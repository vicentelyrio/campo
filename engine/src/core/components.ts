import { defineComponent, Types } from 'bitecs'

export const Position = defineComponent({
  x: Types.f32,
  y: Types.f32,
}) as unknown as {
  x: Float32Array
  y: Float32Array
}

export const Renderable = defineComponent({
  glyphCode: Types.ui8,
}) as unknown as {
  glyphCode: Uint8Array
}
