export const IMAGE_RATIOS = [
  { value: '1:1', label: '1:1', class: 'w-6 h-6' },
  { value: '16:9', label: '16:9', class: 'w-8 h-4.5' },
  { value: '9:16', label: '9:16', class: 'w-4.5 h-8' },
  { value: '4:3', label: '4:3', class: 'w-7 h-5' },
  { value: '3:4', label: '3:4', class: 'w-5 h-7' },
]

export const ART_STYLES = [
  { id: 'general', name: '通用风格' },
  { id: 'anime', name: '二次元' },
  { id: 'realistic', name: '写实摄影' },
  { id: 'cyberpunk', name: '赛博朋克' },
  { id: '3d', name: '3D 设计' },
  { id: 'oil', name: '油画' },
]

export const DEFAULT_GENERATION_PARAMS = {
  width: 1024,
  height: 1024,
  steps: 30,
  cfg_scale: 7,
}
