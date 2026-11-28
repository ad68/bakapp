import { Route, Routes, useLocation } from "react-router-dom";
import Home from '@/modules/Home'
import Login from '@/modules/Login'
import TechnicalAttachment from '@/modules/TechnicalAttachment'
import LocationDetermination from '@/modules/TechnicalAttachment/LocationDetermination'
import LocationWithFile from '@/modules/TechnicalAttachment/LocationWithFile'
import LocationDeterminationType from '@/modules/TechnicalAttachment/LocationDeterminationType'
import SubjectNotExist from '@/modules/TechnicalAttachment/SubjectNotExist'
import LocationOnMap from '@/modules/TechnicalAttachment/LocationOnMap'
import DraftLocationOnMap from '@/modules/TechnicalAttachment/DraftLocationOnMap'
import DraftLocationOnMapAll from '@/modules/TechnicalAttachment/DraftLocationOnMapAll'
import DraftLocationListLocate from '@/modules/TechnicalAttachment/DraftLocationListLocate'
import DraftLocationOnMapView from '@/modules/TechnicalAttachment/DraftLocationOnMapView'
import DraftLocationList from '@/modules/TechnicalAttachment/DraftLocationList'
import DraftLocationListAll from '@/modules/TechnicalAttachment/DraftLocationListAll'
import CheckSpecifications from '@/modules/TechnicalAttachment/CheckSpecifications'
import InsuranceDetail from '@/modules/TechnicalAttachment/InsuranceDetail'
import PrivateInfo from '@/modules/TechnicalAttachment/PrivateInfo'
import LandDivision from '@/modules/TechnicalAttachment/LandDivision'
import CheckSpecificationsTabs from '@/modules/TechnicalAttachment/CheckSpecificationsTabs'
/* import ScreenShot from '@/modules/ScreenShot' */

import Pagination from '@/modules/Pagination'
import Damage from '@/modules/Damage/Home'
import DamageRegistration from '@/modules/Damage/DamageRegistration'
import CurrentActions from '@/modules/Damage/CurrentActions'
import PreviousActions from '@/modules/Damage/Search'
import Search from '@/modules/Damage/Search'
import PhenologyMonitoring from '@/modules/PhenologyMonitoring/Home'
import PhenologyMonitoringCases from '@/modules/PhenologyMonitoring/Cases'
import PhenologyMonitoringProgram from '@/modules/PhenologyMonitoring/Program'
import PhenologyMonitoringEmergencyVisit from '@/modules/PhenologyMonitoring/EmergencyVisit'
import Profile from '@/modules/Profile'
/* import Indexdb from '@/modules/Indexdb' */
import ProtectedRoute from './ProtectedRoute'
import MAIN_LAYOUT from '../components/layout/MainLayout'
import DashboardLayout from '../components/layout/DashboardLayout'
import LocationReviews from '../modules/Offline/LocationReviews'
import LocationReviewDetail from '../modules/Offline/LocationReviewDetail'
import OfflineLandDivision from '../modules/Offline/LandDivision'
import LocationOnMapOffline from '../modules/Offline/LocationOnMap'
import DocumentUpload from '../modules/Offline/DocumentUpload'
import SendGroupSms from '../modules/TechnicalAttachment/SendGroupSms'
import SendGroupToOffline from '../modules/TechnicalAttachment/SendGroupToOffline'
import LocationDeterminationTypeOffline from '../modules/Offline/LocationDeterminationType'
import OfflineSubjectNotExist from '../modules/Offline/SubjectNotExist'
import PrivateInfoOffline from '../modules/Offline/PrivateInfo'
import OfflineMap from '../modules/Offline/OfflineMap'
import OfflineDraftLocationList from '../modules/Offline/DraftLocationList'
import OfflineDraftLocationOnMapAll from '../modules/Offline/DraftLocationOnMapAll'
import Rules from '@/modules/rules'
import Education from '@/modules/Education'
import Reports from '@/modules/Reports/Home'
import SmsReports from '@/modules/Reports/Sms'
import Notifications from '@/modules/Notifications'
import GamificationTargets from '@/modules/Gamification/Targets'
import Ranking from '@/modules/Gamification/Ranking'
import UserProgress from '@/modules/Gamification/UserProgress'
import OfflineMapSetting from '@/modules/Setting/OfflineMap'
import OfflineTechnicalAttachment from '@/modules/Offline/TechnicalAttachment'
import Contract from '@/modules/Contract'
import Tools from '@/modules/Tools'
import Sign from '@/modules/Sign'
import Webcam from '@/modules/Webcam'
import Tickets from '@/modules/Support/Tickets'
import SalarySlip from '@/modules/SalarySlip'
import IdCard from '@/modules/IdCard'
/* import GoogleMap from '@/modules/GoogleMap' */
import { useEffect } from "react";
export default function Index() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }, [pathname]);
    const mainLayoutRoutes = [
        { path: "/check-specifications", element: <CheckSpecifications /> },
        { path: "/sign", element: <Sign /> },
        { path: "/pagination", element: <Pagination /> },
        { path: "/check-specifications-tabs", element: <CheckSpecificationsTabs /> },
        { path: "/profile", element: <Profile /> },
        { path: "/id-card", element: <IdCard /> },
        { path: "/salary-slip", element: <SalarySlip /> },
        { path: "/gamification-targets", element: <GamificationTargets /> },
        { path: "/notifications", element: <Notifications /> },
        { path: "/Rules", element: <Rules /> },
        { path: "/education", element: <Education /> },
        { path: "/contract", element: <Contract /> },
        { path: "/tools", element: <Tools /> },
        { path: "/webcam", element: <Webcam /> },
    ];
    const DamageRoutes = [
        { path: "home", element: <Damage /> },
        { path: "damage-registration", element: <DamageRegistration /> },
        { path: "current-actions", element: <CurrentActions /> },
        { path: "previous-actions", element: <PreviousActions /> },
        { path: "search", element: <Search /> },
    ];
    const PhenologyMonitoringRoutes = [
        { path: "home", element: <PhenologyMonitoring /> },
        { path: "cases", element: <PhenologyMonitoringCases /> },
        { path: "program", element: <PhenologyMonitoringProgram /> },
        { path: "emergency-visit", element: <PhenologyMonitoringEmergencyVisit /> },
    ];
    const GamificationRoutes = [
        { path: "targets", element: <GamificationTargets /> },
        { path: "ranking", element: <Ranking /> },
        { path: "progress", element: <UserProgress /> },

    ];
    const TechnicalAttachmentRoutes = [
        { path: "location-with-file", element: <LocationWithFile /> },
        { path: "location-determination", element: <LocationDetermination /> },
        { path: "location-determination-type", element: <LocationDeterminationType /> },
        { path: "subject-not-exist", element: <SubjectNotExist /> },
        { path: "location-on-map", element: <LocationOnMap /> },
        { path: "draft-location-on-map", element: <DraftLocationOnMap /> },
        { path: "draft-location-on-map-all", element: <DraftLocationOnMapAll /> },
        { path: "draft-location-list", element: <DraftLocationList /> },
        { path: "draft-location-list-all", element: <DraftLocationListAll /> },
        { path: "draft-location-list-locate", element: <DraftLocationListLocate /> },
        { path: "draft-location-on-map-view", element: <DraftLocationOnMapView /> },
        { path: "send-group-sms", element: <SendGroupSms /> },
        { path: "send-group-to-offline", element: <SendGroupToOffline /> },
        { path: "private-info", element: <PrivateInfo /> },
        { path: "land-division", element: <LandDivision /> },
        { path: "insurance-detail", element: <InsuranceDetail /> },
    ];
    const dashboardLayoutRoutes = [
        { path: "/home", element: <Home /> },
        { path: "/technical-attachment", element: <TechnicalAttachment /> },
    ];
    const ReportsRoutes = [
        { path: "", element: <Reports /> },
        { path: "sms", element: <SmsReports /> },
    ];
    const OfflineRoutes = [
        { path: "locate-reviews", element: <LocationReviews /> },
        { path: "locate-reviews/:id", element: <LocationReviewDetail /> },
        { path: "land-division/:id", element: <OfflineLandDivision /> },
        { path: "location-on-map/:id", element: <LocationOnMapOffline /> },
        { path: "location-determination-type/:id", element: <LocationDeterminationTypeOffline /> },
        { path: "document-upload", element: <DocumentUpload /> },
        { path: "subject-not-exist/:id", element: <OfflineSubjectNotExist /> },
        { path: "private-info/:id", element: <PrivateInfoOffline /> },
        { path: "map", element: <OfflineMap /> },
        { path: "technical-attachment", element: <OfflineTechnicalAttachment /> },
        { path: "draft-location-list", element: <OfflineDraftLocationList /> },
        { path: "draft-location-on-map-all", element: <OfflineDraftLocationOnMapAll /> },
    ];
    const SettingRoutes = [
        { path: "offline-map", element: <OfflineMapSetting /> },
    ];
    const SupportsRoutes = [
        { path: "tickets", element: <Tickets /> },

    ];
    return <Routes>
        <Route path="/" element={<Login />} />
        <Route element={<MAIN_LAYOUT />}>
            {mainLayoutRoutes.map(({ path, element }) => (
                <Route
                    key={path}
                    path={path}
                    element={<ProtectedRoute>{element}</ProtectedRoute>}
                />
            ))}
        </Route>
        <Route element={<DashboardLayout />}>
            {dashboardLayoutRoutes.map(({ path, element }) => (
                <Route
                    key={path}
                    path={path}
                    element={<ProtectedRoute>{element}</ProtectedRoute>}
                />
            ))}
        </Route>
        <Route path="damage" element={<DashboardLayout />}>
            {DamageRoutes.map(({ path, element }) => (
                <Route
                    key={path}
                    path={path}
                    element={<ProtectedRoute>{element}</ProtectedRoute>}
                />
            ))}
        </Route>
        <Route path="technical-attachment" element={<DashboardLayout />}>
            {TechnicalAttachmentRoutes.map(({ path, element }) => (
                <Route
                    key={path}
                    path={path}
                    element={<ProtectedRoute>{element}</ProtectedRoute>}
                />
            ))}
        </Route>
        <Route path="support" element={<DashboardLayout />}>
            {SupportsRoutes.map(({ path, element }) => (
                <Route
                    key={path}
                    path={path}
                    element={<ProtectedRoute>{element}</ProtectedRoute>}
                />
            ))}
        </Route>
        <Route path="phenology-monitoring" element={<DashboardLayout />}>
            {PhenologyMonitoringRoutes.map(({ path, element }) => (
                <Route
                    key={path}
                    path={path}
                    element={<ProtectedRoute>{element}</ProtectedRoute>}
                />
            ))}
        </Route>
        <Route path="offline" element={<DashboardLayout />}>
            {OfflineRoutes.map(({ path, element }) => (
                <Route
                    key={path}
                    path={path}
                    element={<ProtectedRoute>{element}</ProtectedRoute>}
                />
            ))}
        </Route>
        <Route path="reports" element={<DashboardLayout />}>
            {ReportsRoutes.map(({ path, element }) => (
                <Route
                    key={path}
                    path={path}
                    element={<ProtectedRoute>{element}</ProtectedRoute>}
                />
            ))}
        </Route>
        <Route path="gamification" element={<MAIN_LAYOUT />}>
            {GamificationRoutes.map(({ path, element }) => (
                <Route
                    key={path}
                    path={path}
                    element={<ProtectedRoute>{element}</ProtectedRoute>}
                />
            ))}
        </Route>
        <Route path="setting" element={<MAIN_LAYOUT />}>
            {SettingRoutes.map(({ path, element }) => (
                <Route
                    key={path}
                    path={path}
                    element={<ProtectedRoute>{element}</ProtectedRoute>}
                />
            ))}
        </Route>
        {/*   <Route path="/index-db" element={<Indexdb />} /> */}
        {/*  <Route path="screen-shot" element={<ScreenShot />} />
        <Route path="webcam" element={<Webcam />} />
        <Route path="google-map" element={<GoogleMap />} /> */}
    </Routes>
}
