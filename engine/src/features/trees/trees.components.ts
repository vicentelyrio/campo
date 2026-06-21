import { defineComponent, Types } from 'bitecs'

export const Health = defineComponent({
  hp: Types.ui8,
  maxHp: Types.ui8,
}) as unknown as {
  hp: Uint8Array
  maxHp: Uint8Array
}

// Tag — presence marks an entity as choppable
export const Choppable = defineComponent({}) as unknown as object
