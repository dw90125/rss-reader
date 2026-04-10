import { Container, Navbar, Nav } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import { Settings, Home, Rss } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
            <Rss className="me-2" />
            RSS Reader
          </Navbar.Brand>

          <Nav className="ms-auto">
            {location.pathname === "/" && (
              <Nav.Link as={Link} to="/settings">
                <Settings size={18} className="me-1" />
                Settings
              </Nav.Link>
            )}

            {location.pathname === "/settings" && (
              <Nav.Link as={Link} to="/">
                <Home size={18} className="me-1" />
                Home
              </Nav.Link>
            )}
          </Nav>
        </Container>
      </Navbar>

      <Container>
        <main>{children}</main>
      </Container>
    </>
  );
};

export default Layout;
