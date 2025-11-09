import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useRoute } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Dashboard from "./pages/Dashboard";
import Lessons from "./pages/Lessons";
import LessonView from "./pages/LessonView";
import Vocabulary from "./pages/Vocabulary";
import Progress from "./pages/Progress";
import Achievements from "./pages/Achievements";
import Quiz from "./pages/Quiz";
import Landing from "./pages/Landing";
import DashboardLayout from "./components/DashboardLayout";

function Router() {
  const [isLanding] = useRoute("/");
  
  // Landing page without layout
  if (isLanding) {
    return <Landing />;
  }
  
  // All other routes with dashboard layout
  return (
    <DashboardLayout>
      <Switch>
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/lessons" component={Lessons} />
        <Route path="/lesson/:day" component={LessonView} />
        <Route path="/vocabulary" component={Vocabulary} />
        <Route path="/quiz" component={Quiz} />
        <Route path="/progress" component={Progress} />
        <Route path="/achievements" component={Achievements} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </DashboardLayout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
