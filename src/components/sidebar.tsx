'use client'

import React, { useEffect, useState } from 'react'
import {
  Blocks,
  Terminal,
  Settings,
  Moon,
  Sun,
  History,
  LayoutGrid,
  ChevronRight,
  ChevronDown,
  Search,
} from 'lucide-react'
import {
  Play,
  Brain,
  ChatCircle,
  PaperPlaneTilt,
  GitBranch,
  SquaresFour,
  GitMerge,
  ArrowsClockwise,
  Code,
  BracketsCurly,
  Globe,
  WebhooksLogo,
  Clock,
  Database,
} from '@phosphor-icons/react'
import { useTheme } from 'next-themes'

const nodeCategories = [
  {
    id: 'triggers',
    name: 'Triggers & Inputs',
    items: [
      { type: 'trigger', label: 'Trigger', icon: Play, color: 'var(--family-trigger-icon-color)', bg: 'var(--family-trigger-icon-bg)' },
      { type: 'webhook', label: 'Webhook Trigger', icon: WebhooksLogo, color: 'var(--family-trigger-icon-color)', bg: 'var(--family-trigger-icon-bg)' },
      { type: 'cron', label: 'Cron Schedule', icon: Clock, color: 'var(--family-trigger-icon-color)', bg: 'var(--family-trigger-icon-bg)' },
    ],
  },
  {
    id: 'ai',
    name: 'AI & Models',
    items: [
      { type: 'llm', label: 'LLM Node', icon: Brain, color: 'var(--family-ai-icon-color)', bg: 'var(--family-ai-icon-bg)' },
      { type: 'prompt', label: 'Prompt', icon: ChatCircle, color: 'var(--family-ai-icon-color)', bg: 'var(--family-ai-icon-bg)' },
    ],
  },
  {
    id: 'logic',
    name: 'Logic & Flow Control',
    items: [
      { type: 'condition', label: 'Condition', icon: GitBranch, color: 'var(--family-logic-icon-color)', bg: 'var(--family-logic-icon-bg)' },
      { type: 'parallel', label: 'Parallel Split', icon: SquaresFour, color: 'var(--family-logic-icon-color)', bg: 'var(--family-logic-icon-bg)' },
      { type: 'join', label: 'Join / Merge', icon: GitMerge, color: 'var(--family-logic-icon-color)', bg: 'var(--family-logic-icon-bg)' },
      { type: 'foreach', label: 'ForEach Loop', icon: ArrowsClockwise, color: 'var(--family-logic-icon-color)', bg: 'var(--family-logic-icon-bg)' },
    ],
  },
  {
    id: 'data',
    name: 'Data & Processing',
    items: [
      { type: 'code', label: 'Code Script', icon: Code, color: 'var(--family-data-icon-color)', bg: 'var(--family-data-icon-bg)' },
      { type: 'json', label: 'JSON Extractor', icon: BracketsCurly, color: 'var(--family-data-icon-color)', bg: 'var(--family-data-icon-bg)' },
    ],
  },
  {
    id: 'integration',
    name: 'Integrations & RAG',
    items: [
      { type: 'api', label: 'API Request', icon: Globe, color: 'var(--family-integration-icon-color)', bg: 'var(--family-integration-icon-bg)' },
      { type: 'vector_db', label: 'Vector Search / RAG', icon: Database, color: 'var(--family-integration-icon-color)', bg: 'var(--family-integration-icon-bg)' },
    ],
  },
  {
    id: 'output',
    name: 'Output & Formatting',
    items: [
      { type: 'output', label: 'Output Node', icon: PaperPlaneTilt, color: 'var(--family-output-icon-color)', bg: 'var(--family-output-icon-bg)' },
    ],
  },
]

interface SidebarProps {
  activeView: string
  onViewChange: (view: string) => void
  isConsoleOpen: boolean
  onToggleConsole: () => void
  onOpenSettings: () => void
  onDragStart: (event: React.DragEvent, nodeType: string) => void
}

export function Sidebar({
  activeView,
  onViewChange,
  isConsoleOpen,
  onToggleConsole,
  onOpenSettings,
  onDragStart,
}: SidebarProps) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    triggers: true,
    ai: true,
    logic: true,
    data: true,
  })

  useEffect(() => {
    setTimeout(() => setMounted(true), 0)
  }, [])

  const toggleCategory = (id: string) => {
    setExpandedCategories((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const filteredCategories = nodeCategories
    .map((cat) => ({
      ...cat,
      items: cat.items.filter((item) => item.label.toLowerCase().includes(searchQuery.toLowerCase())),
    }))
    .filter((cat) => cat.items.length > 0)

  const isSearching = searchQuery.length > 0

  return (
    <aside className="z-10 flex h-full w-[220px] shrink-0 flex-col border-r border-sidebar-border/50 bg-sidebar text-sidebar-foreground shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
      <div className="flex h-16 shrink-0 items-center gap-2.5 border-b border-sidebar-border/50 px-5">
        <span aria-hidden="true" className="grid size-6 grid-cols-2 gap-[2px] -rotate-6">
          <span className="rounded-[3px_7px_3px_7px] bg-[#ff705d]" />
          <span className="rounded-[7px_3px_7px_3px] bg-[#c7d8ff]" />
          <span className="rounded-[7px_3px_7px_3px] bg-[#c7d8ff]" />
          <span className="rounded-[3px_7px_3px_7px] bg-[#ff705d]" />
        </span>
        <span className="text-[15px] font-bold tracking-tight text-sidebar-foreground">sktechy</span>
      </div>

      <nav className="custom-scrollbar flex flex-1 flex-col gap-1 overflow-y-auto px-3 pt-4">
        <p className="px-2 pb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-sidebar-foreground/40">Workspace</p>

        <SidebarItem
          icon={LayoutGrid}
          label="Canvas"
          active={activeView === 'canvas'}
          onClick={() => onViewChange('canvas')}
        />
        <SidebarItem
          icon={History}
          label="History"
          active={activeView === 'history'}
          onClick={() => onViewChange('history')}
          badge="Soon"
        />

        <div className="mx-2 my-4 h-px bg-sidebar-border/50" />

        <div className="mb-2 flex flex-col gap-2">
          <div className="flex items-center justify-between px-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-sidebar-foreground/40">Nodes</p>
          </div>

          <div className="group relative px-2">
            <Search className="absolute left-4 top-1/2 size-3.5 -translate-y-1/2 text-sidebar-foreground/40 transition-colors group-focus-within:text-sidebar-foreground/80" />
            <input
              type="text"
              placeholder="Search nodes..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="h-8 w-full rounded-lg border border-sidebar-border/50 bg-sidebar-accent/30 pl-8 pr-3 text-xs text-sidebar-foreground placeholder:text-sidebar-foreground/40 transition-all focus:bg-sidebar-accent/50 focus:outline-none focus:ring-1 focus:ring-sidebar-foreground/20"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1 pb-4">
          {filteredCategories.map((category) => {
            const isExpanded = isSearching || expandedCategories[category.id]

            return (
              <div key={category.id} className="flex flex-col gap-0.5">
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="group flex items-center justify-between rounded-lg px-2 py-1.5 text-sidebar-foreground/60 transition-colors hover:bg-sidebar-accent/40 hover:text-sidebar-foreground"
                >
                  <span className="text-xs font-semibold">{category.name}</span>
                  {isExpanded ? (
                    <ChevronDown className="size-3.5 opacity-60 group-hover:opacity-100" />
                  ) : (
                    <ChevronRight className="size-3.5 opacity-60 group-hover:opacity-100" />
                  )}
                </button>

                <div className={`flex flex-col gap-0.5 overflow-hidden transition-all duration-200 ${isExpanded ? 'mt-0.5 max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                  {category.items.map((item) => (
                    <div
                      key={item.type}
                      draggable
                      onDragStart={(event) => onDragStart(event, item.type)}
                      className="group ml-1 flex cursor-grab select-none items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-sidebar-foreground/70 transition-all duration-150 hover:bg-sidebar-accent hover:text-sidebar-foreground hover:shadow-sm active:cursor-grabbing"
                    >
                      <div
                        className="flex size-6 shrink-0 items-center justify-center rounded-md shadow-sm transition-transform duration-150 group-hover:scale-110"
                        style={{ backgroundColor: item.bg }}
                      >
                        <item.icon size={14} weight="fill" style={{ color: item.color }} />
                      </div>
                      <span className="flex-1 text-[12px] font-medium">{item.label}</span>
                      <Blocks className="size-3 opacity-0 transition-opacity group-hover:opacity-20" />
                    </div>
                  ))}
                </div>
              </div>
            )
          })}

          {filteredCategories.length === 0 && (
            <div className="px-3 py-4 text-center">
              <p className="text-xs text-sidebar-foreground/40">No nodes found</p>
            </div>
          )}
        </div>

        <div className="mx-2 mb-4 h-px bg-sidebar-border/50" />

        <p className="px-2 pb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-sidebar-foreground/40">Tools</p>
        <SidebarItem
          icon={Terminal}
          label="Console"
          active={isConsoleOpen}
          onClick={onToggleConsole}
        />
        <SidebarItem
          icon={Settings}
          label="Settings"
          active={false}
          onClick={onOpenSettings}
        />
      </nav>

      <div className="border-t border-sidebar-border/50 bg-sidebar px-3 pb-4 pt-3">
        {mounted && (
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className={`flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 transition-all duration-150 ${
              theme === 'dark'
                ? 'border-sidebar-border/50 bg-sidebar-accent/40 text-sidebar-foreground/80 hover:bg-sidebar-accent'
                : 'border-[#ff705d]/20 bg-[#ff705d]/[0.07] text-sidebar-foreground/80 hover:bg-[#ff705d]/[0.12]'
            }`}
          >
            {theme === 'dark' ? (
              <Sun className="size-4 text-[#ffb36b]" />
            ) : (
              <Moon className="size-4 text-[#758ac0]" />
            )}
            <span className="text-[13px] font-medium">
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </span>
          </button>
        )}
      </div>
    </aside>
  )
}

function SidebarItem({
  icon: Icon,
  label,
  active,
  onClick,
  badge,
}: {
  icon: React.ElementType
  label: string
  active: boolean
  onClick: () => void
  badge?: string
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left transition-all duration-150 ${
        active
          ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-sm ring-1 ring-sidebar-border/50'
          : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground'
      }`}
    >
      <Icon className={`size-4 shrink-0 ${active ? 'text-sidebar-accent-foreground' : 'opacity-70'}`} />
      <span className="flex-1 text-[13px] font-medium">{label}</span>
      {badge && (
        <span className="rounded-full bg-sidebar-foreground/10 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-sidebar-foreground/50">
          {badge}
        </span>
      )}
    </button>
  )
}