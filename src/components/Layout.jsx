import React, { useEffect } from 'react';
import styled from 'styled-components';
import Navbar from '../pages/Navbar';
import Footer from '../pages/Footer';

function Layout({ children }) {

  // SEO NATIVO con useEffect
  useEffect(() => {
    document.title = "Kareh | Productos para Rehabilitación y Kinesiología";

    // Función que actualiza meta tags
    const updateMetaTag = (name, content, attribute = 'name') => {
      let meta = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, name);
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    // Meta tags básicos
    updateMetaTag(
      'description',
      'Kareh: tienda especializada en productos de rehabilitación, kinesiología y terapia física. Equipos profesionales, insumos terapéuticos y accesorios para ejercicios.'
    );
    updateMetaTag(
      'keywords',
      'kinesiología, rehabilitación, productos kinesicos, terapia física, insumos de kinesiología, bandas elásticas, electroestimulación, ortopedia, Kareh'
    );
    updateMetaTag('author', 'Kareh');
    updateMetaTag('robots', 'index, follow');

    // Open Graph (para compartir en redes)
    updateMetaTag('og:title', 'Kareh | Productos de Rehabilitación y Kinesiología', 'property');
    updateMetaTag(
      'og:description',
      'Encuentra productos profesionales de kinesiología, rehabilitación y terapia física. Calidad garantizada.',
      'property'
    );
    updateMetaTag('og:type', 'website', 'property');
    updateMetaTag('og:image', window.location.origin + '/kareh-banner.jpg', 'property'); 
    updateMetaTag('og:url', window.location.origin, 'property');
    updateMetaTag('og:site_name', 'Kareh', 'property');

    // Twitter Card
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', 'Kareh | Productos para Rehabilitación');
    updateMetaTag('twitter:description', 'La mejor tienda de insumos y productos kinesicos');
    updateMetaTag('twitter:image', window.location.origin + '/kareh-banner.jpg');

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = window.location.origin;

  }, []);

  return (
    <LayoutContainer>
      <Header>
        <Navbar />
      </Header>

      <Main>
        {children}
      </Main>

      <FooterWrapper>
        <Footer />
      </FooterWrapper>
    </LayoutContainer>
  );
}

export default Layout;

// Styled Components
const LayoutContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const Header = styled.header`
  width: 100%;
  background-color: transparent;
  z-index: 100;
`;

const Main = styled.main`
  flex: 1;
  width: 100%;
  padding: 0;
`;

const FooterWrapper = styled.footer`
  width: 100%;
  background-color: #f8f9fa;
  border-top: 1px solid #dee2e6;
  margin-top: auto;
`;