import './FuzzyText.css'

type FuzzyTextProps = { children: string; className?: string }

export default function FuzzyText({ children, className = '' }: FuzzyTextProps) {
  return <span className={`fuzzy-text ${className}`} data-text={children} role="alert">{children}</span>
}
