import COMPONENT_RULES from '@/constants/rules/COMPONENT_RULES'
import CONSTANT_RULES from '@/constants/rules/CONSTANT_RULES'
import HOOK_RULES from '@/constants/rules/HOOK_RULES'
import INTERFACE_RULES from '@/constants/rules/INTERFACE_RULES'
import METHOD_RULES from '@/constants/rules/METHOD_RULES'

const RULE_CATEGORIES = {
  list: [
    COMPONENT_RULES,
    METHOD_RULES,
    HOOK_RULES,
    INTERFACE_RULES,
    CONSTANT_RULES
  ],
  total: [
    COMPONENT_RULES,
    METHOD_RULES,
    HOOK_RULES,
    INTERFACE_RULES,
    CONSTANT_RULES
  ].reduce((sum, category) => sum + category.rules.length, 0)
}

export default RULE_CATEGORIES
