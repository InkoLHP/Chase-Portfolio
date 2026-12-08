import type * as React from 'react'

type ExpandDirection = 'vertical' | 'horizontal' | 'both'
type ExpandSize = { width?: number; height?: number }
type ExpandableState = { isExpanded: boolean }

export interface ExpandableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  children: React.ReactNode | ((state: ExpandableState) => React.ReactNode)
  expanded?: boolean
  onToggle?: () => void
  transitionDuration?: number
  easeType?: string
  expandDirection?: ExpandDirection
  expandBehavior?: 'replace' | 'push'
  initialDelay?: number
  onExpandStart?: () => void
  onExpandEnd?: () => void
  onCollapseStart?: () => void
  onCollapseEnd?: () => void
}

export const Expandable: React.ForwardRefExoticComponent<ExpandableProps & React.RefAttributes<HTMLDivElement>>

export interface ExpandableCardProps extends React.HTMLAttributes<HTMLDivElement> {
  collapsedSize?: ExpandSize
  expandedSize?: ExpandSize
  hoverToExpand?: boolean
  expandDelay?: number
  collapseDelay?: number
}
export const ExpandableCard: React.ForwardRefExoticComponent<ExpandableCardProps & React.RefAttributes<HTMLDivElement>>

export interface ExpandableTriggerProps extends React.HTMLAttributes<HTMLDivElement> {}
export const ExpandableTrigger: React.ForwardRefExoticComponent<ExpandableTriggerProps & React.RefAttributes<HTMLDivElement>>

export interface ExpandableCardPartProps extends React.HTMLAttributes<HTMLDivElement> {}
export const ExpandableCardHeader: React.ForwardRefExoticComponent<ExpandableCardPartProps & React.RefAttributes<HTMLDivElement>>
export const ExpandableCardContent: React.ForwardRefExoticComponent<ExpandableCardPartProps & React.RefAttributes<HTMLDivElement>>
export const ExpandableCardFooter: React.ForwardRefExoticComponent<ExpandableCardPartProps & React.RefAttributes<HTMLDivElement>>

export interface ExpandableContentProps extends React.HTMLAttributes<HTMLDivElement> {
  preset?: 'fade' | 'slide-up' | 'slide-down' | 'slide-left' | 'slide-right' | 'scale' | 'rotate' | 'blur-sm' | 'blur-md' | 'blur-lg'
  animateIn?: Record<string, unknown>
  animateOut?: Record<string, unknown>
  stagger?: boolean
  staggerChildren?: number
  keepMounted?: boolean
}
export const ExpandableContent: React.ForwardRefExoticComponent<ExpandableContentProps & React.RefAttributes<HTMLDivElement>>

export function useExpandable(): ExpandableState & { toggleExpand: () => void; expandDirection: ExpandDirection }
export const ExpandableContext: React.Context<unknown>
