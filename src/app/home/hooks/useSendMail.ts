import { addToast } from '@heroui/react'
import { useState } from 'react'

export default function useSendMail() {
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [token, setToken] = useState<string>('')

  const sendMail = (event: React.FormEvent<HTMLFormElement>) => {
    if (!token) {
      addToast({
        title: '¡Error!',
        description: 'Por favor, verifica que no eres un robot.',
        color: 'danger'
      })
      return
    }

    setIsLoading(true)

    const formData = new FormData(event.currentTarget)
    const form = event.currentTarget as HTMLFormElement
    const data: Record<string, FormDataEntryValue | FormDataEntryValue[]> = {}

    for (const [key] of formData.entries()) {
      const allValues = formData.getAll(key)
      data[key] = allValues.length > 1 ? allValues : allValues[0]
    }

    let collaboration: string = ''

    if (Array.isArray(data.collaboration)) {
      data.collaboration.forEach((element: FormDataEntryValue) => {
        collaboration += `${element}, `
      })

    } else {
      collaboration = `${data.collaboration}`
    }

    fetch('/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        represent: data.represent,
        collaboration,
        idea: data.idea,
        social: data.social,
        observations: data.observations
      })
    })
      .then(async (response) => {
        if (!response.ok) {
          const text = await response.text()
          throw new Error(text)
        } else {
          return response.json()
        }
      })
      .then((data) => {
        if (data.success) {
          form.reset()
          addToast({
            title: '¡Correo enviado!',
            description: 'Tu mensaje ha sido enviado con éxito. Nos pondremos en contacto contigo pronto.',
            color: 'primary'
          })
        }
      })
      .catch((error) => {
        console.error('Error:', error)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  const handleToken = (token: string) => {
    setToken(token)
  }

  return { sendMail, isLoading, handleToken }
}
