import { useEffect } from "react";
import NotesListSection from "./components/notes-list-section";
import NotesSection from "./components/notes-section";
import GroupContextProvider from "./context/group-context-provider";
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import IndividualGroup from "./components/individual-group";

function App() {
  const [mobileView, setMobileView] = useState(window.innerWidth <= 590);
  useEffect(() => {
    const handleResize = () => {
      setMobileView(window.innerWidth <= 590);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <GroupContextProvider>
      <BrowserRouter>
        {mobileView ? (
          <Routes>
            <Route
              path="/"
              element={<NotesListSection mobileView={mobileView} />}
            />
            <Route
              path="/:id"
              element={<IndividualGroup mobileView={mobileView} />}
            />
          </Routes>
        ) : (
          <>
            <NotesListSection />
            <NotesSection />
          </>
        )}
      </BrowserRouter>
    </GroupContextProvider>
  );
}

export default App;
