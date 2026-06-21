import { defineComponent, Types } from 'bitecs'

export const Construction = defineComponent({
  progress: Types.f32,
  required: Types.f32,
}) as unknown as {
  progress: Float32Array
  required: Float32Array
}

// Tag marking a completed building
export const Building = defineComponent({}) as unknown as object
