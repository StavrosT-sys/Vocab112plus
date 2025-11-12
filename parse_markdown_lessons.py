#!/usr/bin/env python3.11
"""
Parse the ESL Course Markdown file and convert to JSON format.
This preserves the exact structure from the approved 112-lesson curriculum.
"""

import json
import re
from typing import List, Dict

def parse_lessons_from_markdown(filepath: str) -> List[Dict]:
    """Parse all 112 lessons from the Markdown source file."""
    
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    lessons = []
    
    # Split by "Day X:" markers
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
        # Handle optional --- separator with multiple blank lines around it
        title_match = re.search(r'^([^\n]+(?:\n[^\n]+)*?)\s*(?:---)?\s*Week (\d+)', lesson_content)
        if not title_match:
            print(f"⚠️  Could not parse title for Day {day_num}")
            continue
        
        title = ' '.join(title_match.group(1).split())  # Join multi-line titles
        week_num = int(title_match.group(2))
        
        # Determine if this is a review lesson
        is_review = "Review and Practice" in title
        
        # Extract word counts
        counts_match = re.search(r'New words this lesson: (\d+) \| Total words learned: (\d+)', lesson_content)
        if counts_match:
            new_words_count = int(counts_match.group(1))
            total_words = int(counts_match.group(2))
        else:
            # Review lessons might not have word counts
            new_words_count = 0
            # Try to find just "Total words learned"
            total_match = re.search(r'Total words learned: (\d+)', lesson_content)
            if total_match:
                total_words = int(total_match.group(1))
            else:
                total_words = 0
        
        # Extract new words section
        new_words = []
        if new_words_count > 0:
            # Find "New Words:" section
            words_section = re.search(r'New Words:\s*\n(.*?)\nPhrases:', lesson_content, re.DOTALL)
            if words_section:
                words_text = words_section.group(1)
                # Remove "---" separators
                words_text = re.sub(r'\n---\n', ' ', words_text)
                # Extract words from numbered format: "1. word, 2. word, ..."
                # Handle both "1. word," and "1. word" formats
                words_matches = re.findall(r'\d+\.\s*([^,\d\n]+?)(?=,\s*\d+\.|$)', words_text)
                new_words = [w.strip() for w in words_matches if w.strip()]
        
        # Extract phrases section
        phrases = []
        phrases_section = re.search(r'Phrases:\s*\n(.*?)(?=\nDay \d+:|$)', lesson_content, re.DOTALL)
        if phrases_section:
            phrases_text = phrases_section.group(1)
            # Remove "---" separators
            phrases_text = re.sub(r'\n---\n', '\n', phrases_text)
            # Extract phrases from numbered format
            # Match patterns like "1. phrase" or "10. phrase" 
            phrase_matches = re.findall(r'^\s*\d+\.\s*(.+?)$', phrases_text, re.MULTILINE)
            for phrase in phrase_matches:
                clean_phrase = phrase.strip()
                if clean_phrase:
                    phrases.append(clean_phrase)
        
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
        print(f"✓ Day {day_num:3d}: {title[:55]:<55} ({len(new_words):3d} words, {len(phrases):2d} phrases){review_marker}")
    
    return sorted(lessons, key=lambda x: x['day'])

def main():
    print("=" * 110)
    print("PARSING ESL COURSE FROM MARKDOWN - 112 LESSONS")
    print("=" * 110)
    print()
    
    input_file = '/home/ubuntu/upload/ESL_Course_112_Lessons_FINAL.md'
    output_file = '/home/ubuntu/esl-course-dashboard/client/public/lessons_oxford.json'
    
    try:
        lessons = parse_lessons_from_markdown(input_file)
        
        print()
        print("=" * 110)
        print(f"PARSING COMPLETE: {len(lessons)} lessons extracted")
        print("=" * 110)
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
        if lessons:
            print(f"   Final cumulative count: {lessons[-1]['total_words_learned']}")
        print()
        
        # Validate we have 112 lessons
        if len(lessons) != 112:
            print(f"⚠️  WARNING: Expected 112 lessons, but got {len(lessons)}")
            missing = set(range(1, 113)) - set(l['day'] for l in lessons)
            if missing:
                print(f"   Missing days: {sorted(missing)[:20]}{'...' if len(missing) > 20 else ''}")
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
            print(f"   First 5 words: {', '.join(lessons[0]['new_words'][:5])}")
            print()
            print("📝 Sample - Last lesson:")
            print(f"   Day {lessons[-1]['day']}: {lessons[-1]['title']}")
            print(f"   New words: {lessons[-1]['new_words_count']}, Total: {lessons[-1]['total_words_learned']}")
            if lessons[-1]['new_words']:
                print(f"   First 5 words: {', '.join(lessons[-1]['new_words'][:5])}")
        
    except Exception as e:
        print(f"❌ Error: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    main()
