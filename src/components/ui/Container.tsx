import { cn } from '@/lib/utils'

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType
  clean?: boolean
}

/**
 * Componente de container padronizado para manter a consistência
 * de largura máxima e preenchimento lateral em todo o site.
 */
export function Container({
  as: Component = 'div',
  className,
  clean = false,
  children,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        !clean && 'max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
