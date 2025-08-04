import { Input } from '../types/form.interface'

export const INPUTS: Input[] = [
  {
    isRequired: true,
    errorMessage: 'Campo requerido',
    label: 'Nombre completo o nombre de la empresa',
    type: 'text',
    name: 'name'
  },
  {
    isRequired: true,
    errorMessage: 'Campo requerido',
    label: 'Email',
    type: 'email',
    name: 'email'
  },
  {
    isRequired: true,
    errorMessage: 'Campo requerido',
    label: '¿A quién representas?',
    type: 'select',
    name: 'represent',
    options: [
      { value: 'Marca o empresa', label: 'Marca o empresa' },
      { value: 'Emprendimiento personal', label: 'Emprendimiento personal' },
      { value: 'Otro creador de contenido', label: 'Otro creador de contenido' },
      { value: 'Agencia o representante', label: 'Agencia o representante' },
      { value: 'Otro', label: 'Otro' },
    ]
  },
  {
    isRequired: true,
    errorMessage: 'Campo requerido',
    label: '¿Qué tipo de colaboración buscas? (Multiselección)',
    type: 'multiselect',
    name: 'collaboration',
    options: [
      { value: 'Mención breve en video', label: 'Mención breve en video' },
      { value: 'Video patrocinado completo', label: 'Video patrocinado completo' },
      { value: 'Integración de marca dentro del contenido', label: 'Integración de marca dentro del contenido' },
      { value: 'Entrevista / colaboración temática', label: 'Entrevista / colaboración temática' },
      { value: 'Proyecto documental o serie', label: 'Proyecto documental o serie' },
      { value: 'Otro', label: 'Otro' },
    ]
  },
  {
    isRequired: true,
    errorMessage: 'Campo requerido',
    label: 'Cuéntanos tu propuesta o idea de colaboración',
    type: 'text',
    name: 'idea'
  },
  {
    isRequired: false,
    label: 'Sitio web, redes sociales o canal (opcional)',
    type: 'text',
    name: 'social',
  },
  {
    isRequired: false,
    label: '¿Cómo te enteraste del canal o por qué te interesa colaborar? (opcional)',
    type: 'text',
    name: 'observations'
  }
]