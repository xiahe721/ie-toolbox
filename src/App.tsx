import { useEffect, useState } from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { TOOLS, findTool } from "./app/tools";
import type { ToolId } from "./app/tools";
import {
  applyAppearance,
  DEFAULT_APPEARANCE,
  readAppearance,
} from "./appearance";
import type { ColorPresetId, ThemePreference } from "./appearance";
import { HomePage } from "./pages/home/HomePage";
import { ToolPage } from "./pages/tool/ToolPage";
import { AppShell } from "./shell/AppShell";
import { useAppChrome } from "./shell/useAppChrome";

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [appearance, setAppearance] = useState(readAppearance);
  const chrome = useAppChrome(location.pathname);

  useEffect(() => {
    applyAppearance(appearance);
  }, [appearance]);

  if (location.pathname === "/" || location.pathname === "/home") {
    return (
      <HomePage
        onEnter={() => {
          navigate("/tools/gearsense");
          chrome.closeDrawer();
        }}
      />
    );
  }

  const normalized = location.pathname
    .replace(/^\/tools\/?/, "")
    .replace(/\/+$/, "");
  const tool = findTool(normalized) ?? TOOLS[0];
  const go = (next: ToolId) => {
    navigate(`/tools/${next}`);
    chrome.closeDrawer();
  };

  return (
    <AppShell
      tool={tool.id}
      pageTitle={tool.name}
      appearance={appearance}
      chrome={chrome}
      onNavigate={go}
      onHome={() => navigate("/")}
      onColorChange={(colorId: ColorPresetId) =>
        setAppearance((current) => ({ ...current, colorId }))
      }
      onThemeChange={(theme: ThemePreference) =>
        setAppearance((current) => ({ ...current, theme }))
      }
    >
      <Routes>
        <Route path="/tools/:toolId" element={<ToolPage tool={tool} />} />
        <Route
          path="/tools"
          element={<Navigate to="/tools/gearsense" replace />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}

export default App;
