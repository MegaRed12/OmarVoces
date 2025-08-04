'use client'

import { INPUTS } from '@/app/const/inputs.form'
import { Button, Form, Input, Select, SelectItem } from '@heroui/react'
import useSendMail from '../hooks/useSendMail'
import { Turnstile } from '@/app/shared/validation/components/TurnstileButton'

export const CollaborateForm = () => {
  const { sendMail, isLoading, handleToken } = useSendMail()

  return (
    <section className='w-full flex py-4 flex-col justify-center items-center bg-white p-4 rounded-lg shadow-lg'>
      <h5 className='text-3xl font-bold mb-10 text-center text-azulRey'>
        Colaboraciones y Sugerencias
      </h5>

      <div className='w-full max-w-4xl flex flex-col gap-4 p-6 border border-gris-azulado rounded-lg shadow-md'>
        <span className='flex flex-col gap-2'>
          <h6 className='text-2xl font-semibold leading-none tracking-tight text-azulRey'>
            ¿Te interesa colaborar con el canal?
          </h6>
          <p className='text-sm text-azul-oscuro'>
            Cuéntanos un poco más sobre ti o tu marca. Estamos abiertos a propuestas auténticas que
            conecten con nuestra visión de contenido social, cultural y con propósito.
          </p>
        </span>

        <Form
          className='w-full grid grid-cols-1 md:grid-cols-2 place-items-center gap-4'
          onSubmit={(e) => {
            e.preventDefault()
            sendMail(e)
          }}
        >
          {INPUTS.map((input, index) =>
            input.type === 'text' || input.type === 'email' ? (
              <label
                key={index}
                className={`w-full flex flex-col gap-2 ${input.name === 'observations' ? 'md:col-span-2' : ''}`}
                htmlFor={input.name}
              >
                <span className='text-sm text-azul-oscuro'>{input.label}</span>
                <Input
                  isRequired={input.isRequired}
                  errorMessage={input.errorMessage}
                  name={input.name}
                  id={input.name}
                  aria-label={input.name}
                  placeholder={input.label}
                  type={input.type}
                  radius='sm'
                  variant={'bordered'}
                  className='border-gris-azulado'
                />
              </label>
            ) : (
              <label key={index} className='w-full flex flex-col gap-2' htmlFor={input.name}>
                <span className='text-sm text-azul-oscuro'>{input.label}</span>
                <Select
                  key={index}
                  isRequired={input.isRequired}
                  errorMessage={input.errorMessage}
                  className='border-gris-azulado'
                  name={input.name}
                  id={input.name}
                  aria-label={input.name}
                  placeholder={input.label}
                  radius='sm'
                  variant={'bordered'}
                  fullWidth
                  selectionMode={input.type === 'select' ? 'single' : 'multiple'}
                >
                  {(input.options ?? []).map((option) => (
                    <SelectItem key={option.value}>{option.label}</SelectItem>
                  ))}
                </Select>
              </label>
            )
          )}
          <div className='w-full flex flex-col justify-end items-end gap-2 md:col-span-2'>
            <Turnstile onVerify={(token) => handleToken(token)} />
          </div>
          <div className='w-full flex gap-2 md:col-span-2 md:justify-end'>
            <Button
              disabled={isLoading}
              isLoading={isLoading}
              className='bg-azulRey text-white md:max-w-max'
              type='submit'
              radius='sm'
              fullWidth
            >
              Enviar
            </Button>
          </div>
        </Form>
      </div>
    </section>
  )
}
