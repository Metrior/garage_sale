import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import { alpha } from '@mui/material/styles'
import { useLanguage } from '../../context/language'
import type { Language } from '../../types'

const LANGUAGE_OPTIONS: { value: Language; label: string }[] = [
  { value: 'en', label: 'EN' },
  { value: 'ru', label: 'RU' },
]

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  return (
    <ToggleButtonGroup
      value={language}
      exclusive
      size="small"
      onChange={(_event, value: Language | null) => {
        if (value) setLanguage(value)
      }}
      aria-label="Language of item titles and descriptions"
      sx={{ mr: { xs: 0.5, sm: 1 } }}
    >
      {LANGUAGE_OPTIONS.map(({ value, label }) => (
        <ToggleButton
          key={value}
          value={value}
          sx={{
            px: { xs: 0.75, sm: 1 },
            py: 0.25,
            fontWeight: 700,
            color: 'inherit',
            borderColor: (theme) => alpha(theme.palette.primary.contrastText, 0.3),
            '&.Mui-selected, &.Mui-selected:hover': { color: 'inherit', bgcolor: 'primary.dark' },
          }}
        >
          {label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  )
}
