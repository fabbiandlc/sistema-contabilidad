'use client';

import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Moon, Sun, Database, Download, Upload } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Configuración
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Personaliza tu experiencia en FinTrack
          </p>
        </div>

        {/* Appearance Settings */}
        <Card title="Apariencia">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                  Modo Oscuro
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Cambia entre tema claro y oscuro
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Sun className="w-4 h-4 text-gray-400" />
                <div className="relative inline-block w-10 mr-2 align-middle select-none">
                  <input
                    type="checkbox"
                    name="toggle"
                    id="toggle"
                    className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                  />
                  <label
                    htmlFor="toggle"
                    className="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 cursor-pointer"
                  />
                </div>
                <Moon className="w-4 h-4 text-gray-400" />
              </div>
            </div>
          </div>
        </Card>

        {/* Data Management */}
        <Card title="Gestión de Datos">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                  Exportar Datos
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Descarga todos tus datos en formato JSON
                </p>
              </div>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Exportar
              </Button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                  Importar Datos
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Restaura datos desde un archivo JSON
                </p>
              </div>
              <Button variant="outline" size="sm">
                <Upload className="w-4 h-4 mr-2" />
                Importar
              </Button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                  Limpiar Datos
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Elimina todos los datos almacenados
                </p>
              </div>
              <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                Limpiar
              </Button>
            </div>
          </div>
        </Card>

        {/* Database Settings */}
        <Card title="Configuración de Base de Datos">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                  Conexión a Supabase
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Configura la conexión a Supabase para sincronización
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Database className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  No configurado
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  URL de Supabase
                </label>
                <input
                  type="text"
                  placeholder="https://your-project.supabase.co"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Clave API
                </label>
                <input
                  type="password"
                  placeholder="Tu clave API de Supabase"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <Button>
                Guardar Configuración
              </Button>
            </div>
          </div>
        </Card>

        {/* About */}
        <Card title="Acerca de">
          <div className="space-y-3">
            <div>
              <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                FinTrack v1.0.0
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Sistema de gestión financiera personal y empresarial
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Desarrollado con Next.js, TypeScript y Tailwind CSS
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
} 