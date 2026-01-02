import React from 'react';

const Loading = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">
      <div className="text-center">
        <div className="mb-8">
          <div className="animate-spin rounded-full h-32 w-32 border-t-4 border-white mx-auto"></div>
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">Relatos de Papel</h1>
        <p className="text-xl text-white opacity-80">Cargando tu experiencia literaria...</p>
        <div className="mt-8">
          <div className="flex justify-center space-x-2">
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loading;