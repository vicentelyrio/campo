import { defineComponent, Types } from 'bitecs'

export const Position = defineComponent({ x: Types.f32, y: Types.f32 }) as unknown as {
  x: Float32Array
  y: Float32Array
}

export const Renderable = defineComponent({ glyphCode: Types.ui8 }) as unknown as {
  glyphCode: Uint8Array
}

export const Growable = defineComponent({
  stage: Types.ui8,
  elapsed: Types.f32,
}) as unknown as {
  stage: Uint8Array
  elapsed: Float32Array
}

export const Health = defineComponent({
  hp: Types.ui8,
  maxHp: Types.ui8,
}) as unknown as {
  hp: Uint8Array
  maxHp: Uint8Array
}

// Tag — presence is what matters, no data stored
export const Choppable = defineComponent({})

export const Construction = defineComponent({
  progress: Types.f32,
  required: Types.f32,
}) as unknown as {
  progress: Float32Array
  required: Float32Array
}

// Tag marking a completed building
export const Building = defineComponent({})
