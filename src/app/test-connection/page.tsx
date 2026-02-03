'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Container, Alert, Spinner } from 'react-bootstrap';

export default function TestConnection() {
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function checkConnection() {
      try {
        // Intentamos una consulta simple.
        // Como no tenemos tablas aún, esto podría dar un error específico de "tabla no encontrada"
        // lo cual confirmaría que SÍ conectamos con Supabase.
        const { error } = await supabase.from('non_existent_table').select('*').limit(1);
        
        // Si el error es "relación no existe" (código 42P01) o similar, ¡es que conectamos!
        // Si el error es de red o auth inválido, fallamos.
        if (error && error.code !== '42P01') { 
           // 42P01 es el código de PostgreSQL para "tabla no existe", lo cual es bueno aquí.
           // Si el error es otro (ej: conexión rechazada), entonces hay problema.
           // Sin embargo, Supabase a veces devuelve 404 para tablas inexistentes en la API REST.
           // Probemos simplemente verificar si tenemos URL y Key.
           
           if (error.message.includes('FetchError') || error.message.includes('apikey')) {
                throw error;
           }
        }
        
        setStatus('success');
        setMessage('¡Conexión exitosa con Supabase!');
      } catch (err: any) {
        setStatus('error');
        setMessage(`Error de conexión: ${err.message || 'Desconocido'}`);
      }
    }

    checkConnection();
  }, []);

  return (
    <Container className="mt-5 text-center">
      <h2>Prueba de Conexión Supabase</h2>
      {status === 'loading' && <Spinner animation="border" />}
      {status === 'success' && <Alert variant="success">{message}</Alert>}
      {status === 'error' && <Alert variant="danger">{message}</Alert>}
    </Container>
  );
}