import { CustomProvider } from "rsuite";
import { useTheme } from "./useTheme";

// Keeps RSuite's theme in step with the one theme.css uses.
const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  return <CustomProvider theme={useTheme()}>{children}</CustomProvider>;
};
export default ThemeProvider;
