import type { ComponentType } from 'react'
import type { ServiceSlug } from '@/types/content'
import { ArchitectureVisual } from './ArchitectureVisual'
import { IntegrationVisual } from './IntegrationVisual'
import { NetworkVisual } from './NetworkVisual'
import { PipelineVisual } from './PipelineVisual'
import { StrategyVisual } from './StrategyVisual'
import { TransformationVisual } from './TransformationVisual'

export const serviceVisuals: Record<ServiceSlug, ComponentType> = {
  'software-engineering': ArchitectureVisual,
  'artificial-intelligence': NetworkVisual,
  'intelligent-automation': PipelineVisual,
  'technology-consulting': StrategyVisual,
  'digital-transformation': TransformationVisual,
  'system-integration': IntegrationVisual,
}
