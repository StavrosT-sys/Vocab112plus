import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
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
  return (
    <Switch>
      {/* Landing page without layout */}
      <Route path="/">
        <Landing />
      </Route>
      
      {/* Dashboard routes with layout */}
      <Route path="/dashboard">
        <DashboardLayout>
          <Dashboard />
        </DashboardLayout>
      </Route>
      
      <Route path="/lessons">
        <DashboardLayout>
          <Lessons />
        </DashboardLayout>
      </Route>
      
      <Route path="/lesson/:day">
        {(params) => (
          <DashboardLayout>
            <LessonView />
          </DashboardLayout>
        )}
      </Route>
      
      <Route path="/vocabulary">
        <DashboardLayout>
          <Vocabulary />
        </DashboardLayout>
      </Route>
      
      <Route path="/quiz">
        <DashboardLayout>
          <Quiz />
        </DashboardLayout>
      </Route>
      
      <Route path="/progress">
        <DashboardLayout>
          <Progress />
        </DashboardLayout>
      </Route>
      
      <Route path="/achievements">
        <DashboardLayout>
          <Achievements />
        </DashboardLayout>
      </Route>
      
      <Route path="/404">
        <NotFound />
      </Route>
      
      {/* Fallback */}
      <Route>
        <NotFound />
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;