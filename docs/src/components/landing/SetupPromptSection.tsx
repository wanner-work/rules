import PromptCard from '@/components/code/PromptCard'
import Section from '@/components/landing/Section'

export default function SetupPromptSection() {
  return (
    <Section
      id="setup-prompt"
      title="Setup prompt"
      description="Copy it, paste it into your coding agent. It installs, configures and links everything."
    >
      <PromptCard />
    </Section>
  )
}
