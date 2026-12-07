import CLASS_RULES from '@/constants/rules/CLASS_RULES'
import COMPONENT_RULES from '@/constants/rules/COMPONENT_RULES'
import CONSTANT_RULES from '@/constants/rules/CONSTANT_RULES'
import HOOK_RULES from '@/constants/rules/HOOK_RULES'
import INTERFACE_RULES from '@/constants/rules/INTERFACE_RULES'
import METHOD_RULES from '@/constants/rules/METHOD_RULES'
import TYPE_RULES from '@/constants/rules/TYPE_RULES'

const CATEGORIES = [
  COMPONENT_RULES,
  METHOD_RULES,
  HOOK_RULES,
  INTERFACE_RULES,
  TYPE_RULES,
  CONSTANT_RULES,
  CLASS_RULES
]

const RULE_CATEGORIES = {
  list: CATEGORIES,
  total: CATEGORIES.reduce((sum, category) => sum + category.rules.length, 0)
}

export default RULE_CATEGORIES
