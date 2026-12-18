import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ProgramDetailPage, ProgramsOverviewPage } from './pages/ProgramsPages';
import { PersonalTrainingPage } from './pages/PersonalTrainingPage';
import { PricingPage } from './pages/PricingPage';
import { SchedulePage } from './pages/SchedulePage';
import { FreeTrialPage } from './pages/FreeTrialPage';
import { TrainerBioPage, TrainersPage } from './pages/TrainersPages';
import { TransformationsPage } from './pages/TransformationsPage';
import { OnlineCoachingPage } from './pages/OnlineCoachingPage';
import { FacilityPage } from './pages/FacilityPage';
import { NutritionPage } from './pages/NutritionPage';
import { ToolsPage } from './pages/ToolsPage';
import { EventsPage, GiftPassesPage, ShopPage } from './pages/CommunityPages';
import { AboutPage, BlogArticlePage, BlogIndexPage, ReviewsPage } from './pages/EditorialPages';
import { CareersPage, ContactPage, FaqPage, LegalPage, NotFoundPage } from './pages/SupportPages';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/programs" element={<ProgramsOverviewPage />} />
            <Route path="/programs/:slug" element={<ProgramDetailPage />} />
            <Route path="/personal-training" element={<PersonalTrainingPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/schedule" element={<SchedulePage />} />
            <Route path="/free-trial" element={<FreeTrialPage />} />
            <Route path="/trainers" element={<TrainersPage />} />
            <Route path="/trainers/:slug" element={<TrainerBioPage />} />
            <Route path="/transformations" element={<TransformationsPage />} />
            <Route path="/online-coaching" element={<OnlineCoachingPage />} />
            <Route path="/facility" element={<FacilityPage />} />
            <Route path="/nutrition" element={<NutritionPage />} />
            <Route path="/tools" element={<ToolsPage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/gift-passes" element={<GiftPassesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/blog" element={<BlogIndexPage />} />
            <Route path="/blog/:slug" element={<BlogArticlePage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/legal" element={<LegalPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
