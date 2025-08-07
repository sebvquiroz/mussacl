'use server'

import { supabase } from '@/lib/supabase'

export async function subscribeEmail(formData: FormData) {
  const email = formData.get('email') as string

  if (!email || !email.includes('@')) {
    return {
      success: false,
      message: 'Por favor ingresa un email válido'
    }
  }

  try {
    // Intentar insertar el email
    const { data, error } = await supabase
      .from('subscribers')
      .insert([
        { 
          email: email.toLowerCase().trim(),
          source: 'coming_soon_page'
        }
      ])
      .select()

    if (error) {
      // Si el email ya existe
      if (error.code === '23505') {
        return {
          success: false,
          message: 'Este email ya está registrado'
        }
      }
      
      console.error('Error inserting subscriber:', error)
      return {
        success: false,
        message: 'Error al registrar el email. Intenta de nuevo.'
      }
    }

    // Obtener el conteo total actualizado
    const { count } = await supabase
      .from('subscribers')
      .select('*', { count: 'exact', head: true })
      .eq('is_active', true)

    return {
      success: true,
      message: '¡Gracias! Te notificaremos cuando estemos listos.',
      totalSubscribers: count || 0
    }

  } catch (error) {
    console.error('Unexpected error:', error)
    return {
      success: false,
      message: 'Error inesperado. Intenta de nuevo.'
    }
  }
}

export async function getSubscriberCount() {
  try {
    const { count, error } = await supabase
      .from('subscribers')
      .select('*', { count: 'exact', head: true })
      .eq('is_active', true)

    if (error) {
      console.error('Error getting subscriber count:', error)
      return 0
    }

    return count || 0
  } catch (error) {
    console.error('Unexpected error getting count:', error)
    return 0
  }
}
