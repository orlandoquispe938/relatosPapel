import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-blue-600 text-white p-6 mt-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h6 className="text-lg font-semibold">Relatos de Papel</h6>
          <p className="text-sm">
            Tu librería en línea favorita.
          </p>
        </div>
        <div>
          <h6 className="text-lg font-semibold">Enlaces</h6>
          <a href="#" className="block text-white hover:text-gray-200">Sobre Nosotros</a>
          <a href="#" className="block text-white hover:text-gray-200">Contacto</a>
          <a href="#" className="block text-white hover:text-gray-200">Política de Privacidad</a>
        </div>
        <div>
          <h6 className="text-lg font-semibold">Soporte</h6>
          <a href="/support" className="block text-white hover:text-gray-200">Centro de Ayuda</a>
          <a href="#" className="block text-white hover:text-gray-200">Envíos</a>
          <a href="#" className="block text-white hover:text-gray-200">Devoluciones</a>
        </div>
      </div>
      <p className="text-sm text-center mt-4">
        © 2026 Prueba de sistema para proyecto UNIR Rogger S. & Orlando Q. Todos los derechos reservados.
      </p>
    </footer>
  );
};

export default Footer;