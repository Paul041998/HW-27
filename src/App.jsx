import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import ContactList from "./pages/ContactList";
import AddContactForm from "./pages/AddContactForm";
import Page404 from "./pages/Page404";
import { ThemeProvider, useTheme } from "./contexts/ThemeContext";
import { LanguageProvider, useLanguage } from "./contexts/LanguageContext";
import "./App.css";

function Header() {
  const { toggleTheme } = useTheme();
  const { toggleLanguage, language } = useLanguage();

  return (
    <header>
      <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
        {language === "uk" ? "Контакти" : "Contacts"}
      </NavLink>
      <NavLink
        to="/add"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        {language === "uk" ? "Додати" : "Add Contact"}
      </NavLink>

      <button onClick={toggleTheme}>
        {language === "uk" ? "Тема" : "Theme"}
      </button>
      <button onClick={toggleLanguage}>
        {language === "uk" ? "Мова" : "Lang"}
      </button>
    </header>
  );
}

function AppContent() {
  const { theme } = useTheme();
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("contacts"));
    if (saved?.length) {
      setContacts(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const addContact = (contact) => setContacts([...contacts, contact]);
  const deleteContact = (phone) =>
    setContacts(contacts.filter((c) => c.phone !== phone));

  return (
    <div className={`app ${theme}`}>
      <Header />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <ContactList contacts={contacts} onDelete={deleteContact} />
            }
          />
          <Route
            path="/add"
            element={<AddContactForm onSave={addContact} onCancel={() => {}} />}
          />
          <Route path="*" element={<Page404 />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}
