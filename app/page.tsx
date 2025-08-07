'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Mail, Users, Clock, Instagram, Loader2 } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import Image from 'next/image'
import { subscribeEmail, getSubscriberCount } from './actions/subscribe'

export default function ComingSoonPage() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [subscriberCount, setSubscriberCount] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error'>('success')

  // Cargar el conteo inicial
  useEffect(() => {
    const loadSubscriberCount = async () => {
      const count = await getSubscriberCount()
      setSubscriberCount(count)
    }
    loadSubscriberCount()
  }, [])

  // Simular tiempo de carga inicial
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500) // 2.5 segundos de loading

    return () => clearTimeout(timer)
  }, [])

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)
    setMessage('')

    try {
      const formData = new FormData()
      formData.append('email', email)
      
      const result = await subscribeEmail(formData)

      if (result.success) {
        setIsSubscribed(true)
        setEmail('')
        setMessageType('success')
        setMessage(result.message)
        if (result.totalSubscribers) {
          setSubscriberCount(result.totalSubscribers)
        }
      } else {
        setMessageType('error')
        setMessage(result.message)
      }
    } catch (error) {
      setMessageType('error')
      setMessage('Error inesperado. Intenta de nuevo.')
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
        <div className="text-center">
          {/* Logo animado */}
          <div className="mb-8">
            <h1 className="text-8xl font-black tracking-widest text-white animate-pulse" 
                style={{
                  textShadow: '0 0 30px rgba(255,255,255,0.5)',
                  animation: 'logoGlow 2s ease-in-out infinite alternate'
                }}>
              MÜSSA
            </h1>
            <div className="mt-2 text-center">
              <span className="text-lg text-gray-300 tracking-widest">Concept.</span>
            </div>
          </div>
          
          {/* Texto de loading */}
          <div className="mb-8">
            <p className="text-xl text-gray-400 mb-4">loading for us</p>
            
            {/* Barra de progreso animada */}
            <div className="w-64 h-1 bg-gray-800 rounded-full mx-auto overflow-hidden">
              <div className="h-full bg-white rounded-full animate-pulse" 
                   style={{
                     animation: 'loading 2.5s ease-in-out infinite'
                   }}>
              </div>
            </div>
          </div>
          
          {/* Puntos animados */}
          <div className="flex justify-center space-x-2">
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
          </div>
        </div>
        
        <style jsx>{`
          @keyframes loading {
            0% { width: 0%; }
            50% { width: 70%; }
            100% { width: 100%; }
          }
          
          @keyframes logoGlow {
            from { 
              text-shadow: 0 0 30px rgba(255,255,255,0.5);
            }
            to { 
              text-shadow: 0 0 50px rgba(255,255,255,0.8), 0 0 70px rgba(255,255,255,0.4);
            }
          }
        `}</style>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black dark:bg-black bg-white text-black dark:text-white animate-fade-in">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <h1 className="text-4xl font-black tracking-widest text-black dark:text-white" 
                style={{
                  textShadow: '0 0 20px rgba(0,0,0,0.3)'
                }}>
              MÜSSA
            </h1>
            <span className="ml-3 text-sm text-gray-800 dark:text-gray-400 tracking-widest">Concept.</span>
          </div>
          <div className="flex gap-4 items-center">
            <Instagram className="w-6 h-6 hover:text-gray-800 dark:hover:text-gray-300 cursor-pointer transition-colors" />
            <svg 
              className="w-6 h-6 hover:text-gray-800 dark:hover:text-gray-300 cursor-pointer transition-colors" 
              viewBox="0 0 24 24" 
              fill="currentColor"
            >
              <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
            </svg>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Video Background */}
      <div className="relative h-screen overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        >
          <source src="/futuristic-abstract-motion.mp4" type="video/mp4" />
          {/* Fallback si no hay video */}
        </video>
        <div className="absolute inset-0 bg-black/50" />
        
        {/* Hero Content Over Video */}
        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <Badge variant="outline" className="mb-6 border-gray-800 dark:border-white text-gray-800 dark:text-white">
            <Clock className="w-4 h-4 mr-2" />
            Próximamente
          </Badge>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            ALGO GRANDE
            <br />
            <span className="text-gray-800 dark:text-gray-400">SE ACERCA</span>
          </h2>
          
          <p className="text-xl text-gray-800 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            La moda urbana está evolucionando. Únete a la revolución del streetwear 
            y sé parte de algo extraordinario.
          </p>

          {/* Email Signup */}
          <div className="max-w-md mx-auto mb-4">
            {!isSubscribed ? (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <Input
                  type="email"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/90 dark:bg-gray-900/80 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 backdrop-blur-sm"
                  required
                  disabled={isLoading}
                />
                <Button 
                  type="submit" 
                  className="bg-gray-900 dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Mail className="w-4 h-4 mr-2" />
                  )}
                  {isLoading ? 'Enviando...' : 'Notificarme'}
                </Button>
              </form>
            ) : (
                          <div className="bg-green-100/80 dark:bg-green-900/20 border border-green-500 rounded-lg p-4 backdrop-blur-sm">
              <p className="text-green-700 dark:text-green-400 font-medium">
                ¡Gracias! Te notificaremos cuando estemos listos.
              </p>
            </div>
            )}
          </div>

          {/* Message Display */}
          {message && !isSubscribed && (
            <div className={`mb-4 p-3 rounded-lg backdrop-blur-sm ${
              messageType === 'success' 
                ? 'bg-green-100/80 dark:bg-green-900/20 border border-green-500 text-green-700 dark:text-green-400' 
                : 'bg-red-100/80 dark:bg-red-900/20 border border-red-500 text-red-700 dark:text-red-400'
            }`}>
              <p className="text-sm">{message}</p>
            </div>
          )}

          {/* Subscriber Count */}
          <div className="flex items-center justify-center gap-2 text-gray-800 dark:text-gray-400">
            <Users className="w-4 h-4" />
            <span>{subscriberCount} personas ya están esperando</span>
          </div>
        </div>
      </div>

      {/* Product Preview */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center mb-12">NUESTRA COLECCIÓN</h3>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Hoodie Principal */}
          <div className="group cursor-pointer">
            <div className="aspect-square relative overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-900 mb-6">
              <Image
                src="/images/masq-hoodie.png"
                alt="Müssa Hoodie Negro"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
            </div>
            <div className="text-center">
              <p className="text-gray-800 dark:text-gray-400 mb-4">Nuestra Polera Oversize Fina</p>
              <Badge variant="outline" className="border-gray-800 dark:border-white text-gray-800 dark:text-white">Próximamente</Badge>
            </div>
          </div>

          {/* Polera Oversize 1 */}
          <div className="group cursor-pointer">
            <div className="aspect-square relative overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-900 mb-6">
              <Image
                src="/black-oversized-minimalist-logo-tshirt.png"
                alt="Polera Oversize Müssa"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
            </div>
            <div className="text-center">
              <p className="text-gray-800 dark:text-gray-400 mb-4">Corte relajado con diseño minimalista</p>
              <Badge variant="outline" className="border-gray-800 dark:border-white text-gray-800 dark:text-white">Próximamente</Badge>
            </div>
          </div>

          {/* Polera Oversize 2 */}
          <div className="group cursor-pointer">
            <div className="aspect-square relative overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-900 mb-6">
              <Image
                src="/masq-tshirt-2.png"
                alt="Polera Oversize Müssa Clásica"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
            </div>
            <div className="text-center">
              <p className="text-gray-800 dark:text-gray-400 mb-4">Oversize Fina</p>
              <Badge variant="outline" className="border-gray-800 dark:border-white text-gray-800 dark:text-white">Próximamente</Badge>
            </div>
          </div>
        </div>
      </section>
      

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="w-16 h-16 bg-gradient-to-br from-white to-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-black font-bold text-2xl">★</span>
            </div>
            <h4 className="text-xl font-bold mb-2">CALIDAD PREMIUM</h4>
            <p className="text-gray-800 dark:text-gray-400">Materiales de primera calidad para máxima durabilidad</p>
          </div>
          
          <div>
            <div className="w-16 h-16 bg-gradient-to-br from-white to-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-black font-bold text-2xl">◆</span>
            </div>
            <h4 className="text-xl font-bold mb-2">DISEÑO ÚNICO</h4>
            <p className="text-gray-800 dark:text-gray-400">Cada pieza es cuidadosamente diseñada para destacar</p>
          </div>
          
          <div>
            <div className="w-16 h-16 bg-gradient-to-br from-white to-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-black font-bold text-2xl">∞</span>
            </div>
            <h4 className="text-xl font-bold mb-2">EDICIÓN LIMITADA</h4>
            <p className="text-gray-800 dark:text-gray-400">Colecciones exclusivas en cantidades limitadas</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-300 dark:border-gray-800 py-8">
        <div className="container mx-auto px-4 text-center text-gray-800 dark:text-gray-400">
          <p>&copy; 2025 MÜSSA. Todos los derechos reservados.</p>
          <p className="mt-2">Síguenos para estar al día con nuestros lanzamientos</p>
        </div>
      </footer>
      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-in-out;
        }
        
        @keyframes loading {
          0% { width: 0%; }
          50% { width: 70%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  )
}
