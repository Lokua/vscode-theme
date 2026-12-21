// Draw a color from the interpolated coordinates.
@fragment
fn shade(@location(0) uv: vec2<f32>) -> @location(0) vec4<f32> {
    let tint = vec3<f32>(uv.x, uv.y, 0.75);
    return vec4<f32>(tint, 1.0);
}
