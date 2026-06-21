import { defineComponent, Types } from 'bitecs'

export const Growable = defineComponent({
  stage: Types.ui8,
  elapsed: Types.f32,
}) as unknown as {
  stage: Uint8Array
  elapsed: Float32Array
}
