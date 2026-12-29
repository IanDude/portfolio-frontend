import { useNavigation } from "react-router";
import LoadingBar from "./LoadingBar";

const NavigationProgress: React.FC = () => (useNavigation().state === "loading" ? <LoadingBar /> : null);
export default NavigationProgress;
