#!/usr/bin/env python3.11
"""
Parse the ESL Course reference text and convert to JSON format.
This preserves the exact structure from the approved 112-lesson curriculum.
"""

import json
import re
from typing import List, Dict

def parse_lessons_from_text(filepath: str) -> List[Dict]:
    """Parse all 112 lessons from the extracted PDF text."""
    
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    lessons = []
    
    # More flexible pattern to handle multi-line titles
    # Split content by "Day X:" markers first
    day_splits = re.split(r'\n(Day \d+:)', content)
    
    # Process pairs: [text_before, "Day X:", lesson_content, "Day Y:", ...]
    for i in range(1, len(day_splits), 2):
        if i + 1 >= len(day_splits):
            break
            
        day_marker = day_splits[i]
        lesson_content = day_splits[i + 1]
        
        # Extract day number
        day_match = re.search(r'Day (\d+):', day_marker)
        if not day_match:
            continue
        day_num = int(day_match.group(1))
        
        # Extract title (may span multiple lines until "Week")
        title_match = re.search(r'^([^\n]+(?:\n[^\n]+)*?)\nWeek (\d+)', lesson_content)
        if not title_match:
            continue
        
        title = ' '.join(title_match.group(1).split())  # Join multi-line titles
        week_num = int(title_match.group(2))
        
        # Extract word counts
        counts_match = re.search(r'New words this lesson: (\d+) \| Total words learned: (\d+)', lesson_content)
        if not counts_match:
            # Review lessons might not have this
            new_words_count = 0
            total_words = 0
        else:
            new_words_count = int(counts_match.group(1))
            total_words = int(counts_match.group(2))
        
        # Extract new words section
        new_words = []
        if new_words_count > 0:
            words_section = re.search(r'New Words:\s*\n\s*\n(.*?)\n\nPhrases:', lesson_content, re.DOTALL)
            if words_section:
                words_text = words_section.group(1)
                # Extract words from numbered format: "1. word, 2. word, ..."
                words_matches = re.findall(r'\d+\.\s*([^,\d\n]+?)(?=,|\s*\d+\.|$)', words_text)
                new_words = [w.strip() for w in words_matches if w.strip()]
        
        # Extract phrases section
        phrases = []
        phrases_section = re.search(r'Phrases:\s*\n\s*\n(.*?)(?=\n\nDay \d+:|$)', lesson_content, re.DOTALL)
        if phrases_section:
            phrases_text = phrases_section.group(1)
            # Extract phrases from numbered format
            phrase_lines = re.findall(r'\d+\.(.+?)(?=\n\d+\.|$)', phrases_text, re.DOTALL)
            for phrase in phrase_lines:
                clean_phrase = ' '.join(phrase.split()).strip()
                if clean_phrase:
                    phrases.append(clean_phrase)
        
        # Determine if this is a review lesson
        is_review = "Review and Practice" in title
        
        lesson = {
            "id": day_num,
            "day": day_num,
            "week": week_num,
            "title": title,
            "new_words": new_words,
            "new_words_count": len(new_words),
            "total_words_learned": total_words,
            "phrases": phrases,
            "phrases_count": len(phrases),
            "is_review": is_review
        }
        
        lessons.append(lesson)
        
        review_marker = " [REVIEW]" if is_review else ""
        print(f"✓ Day {day_num:3d}: {title[:50]:<50} ({len(new_words):3d} words, {len(phrases):2d} phrases){review_marker}")
    
    return sorted(lessons, key=lambda x: x['day'])

def main():
    print("=" * 100)
    print("PARSING ESL COURSE - 112 LESSONS")
    print("=" * 100)
    print()
    
    input_file = '/home/ubuntu/esl-course-dashboard/esl_course_reference.txt'
    output_file = '/home/ubuntu/esl-course-dashboard/client/public/lessons_oxford.json'
    
    try:
        lessons = parse_lessons_from_text(input_file)
        
        print()
        print("=" * 100)
        print(f"PARSING COMPLETE: {len(lessons)} lessons extracted")
        print("=" * 100)
        print()
        
        # Statistics
        total_new_words = sum(l['new_words_count'] for l in lessons)
        review_lessons = sum(1 for l in lessons if l['is_review'])
        regular_lessons = len(lessons) - review_lessons
        
        print(f"📊 Statistics:")
        print(f"   Total lessons: {len(lessons)}")
        print(f"   Regular lessons: {regular_lessons}")
        print(f"   Review lessons: {review_lessons}")
        print(f"   Total unique words introduced: {total_new_words}")
        print(f"   Final cumulative count: {lessons[-1]['total_words_learned'] if lessons else 0}")
        print()
        
        # Validate we have 112 lessons
        if len(lessons) != 112:
            print(f"⚠️  WARNING: Expected 112 lessons, but got {len(lessons)}")
            missing = set(range(1, 113)) - set(l['day'] for l in lessons)
            if missing:
                print(f"   Missing days: {sorted(missing)}")
        else:
            print("✅ All 112 lessons successfully parsed!")
        print()
        
        # Save to JSON
        with open(output_file, 'w', encoding='utf-8') as f:
            json.dump(lessons, f, indent=2, ensure_ascii=False)
        
        print(f"💾 Successfully saved to: {output_file}")
        print()
        
        # Verify first and last lessons
        if lessons:
            print("📝 Sample - First lesson:")
            print(f"   Day {lessons[0]['day']}: {lessons[0]['title']}")
            print(f"   New words: {lessons[0]['new_words_count']}, Total: {lessons[0]['total_words_learned']}")
            print()
            print("📝 Sample - Last lesson:")
            print(f"   Day {lessons[-1]['day']}: {lessons[-1]['title']}")
            print(f"   New words: {lessons[-1]['new_words_count']}, Total: {lessons[-1]['total_words_learned']}")
        
    except Exception as e:
        print(f"❌ Error: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    main()
