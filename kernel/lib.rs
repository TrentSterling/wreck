//! Excavate the boundary of a local impact cutter. The signed field in the
//! cross-section is min(length(p)-0.8, length(p-center_i)-radius_i).
//! Instead of sampling a grid, solve its outer zero along every requested
//! angle, two rays at once. A lobe may overlap its neighbor or the core,
//! and every center lies inside the core, so there are no floating islands.
//! The JS convex clipper subtracts this profile from each surviving cell.
#![no_std]
use core::arch::wasm32::*;
use core::panic::PanicInfo;

#[panic_handler]
fn panic(_: &PanicInfo) -> ! { unreachable() }

const N: usize = 256;
// Input unit directions in SoA order, output distances, then the 64-direction
// lobe table. Each worker owns its own WASM instance and scratch buffer.
static mut DATA: [f64; N * 3 + 128] = [0.0; N * 3 + 128];

#[no_mangle]
pub extern "C" fn buffer() -> *mut f64 {
    core::ptr::addr_of_mut!(DATA).cast()
}

fn rand(seed: &mut u32) -> f64 {
    *seed = seed.wrapping_mul(1664525).wrapping_add(1013904223);
    (*seed as f64) * (1.0 / 4294967296.0)
}

#[no_mangle]
pub extern "C" fn bore(mut seed: u32, radius: f64, count: usize) {
    if !(3..=N).contains(&count) { return; }
    let xy = buffer();
    // SAFETY: count <= N. Even with odd counts the spare SIMD lane reads
    // only from the unused part of the input, and writes within output.
    // No imports, callbacks, memory growth, shared memory or heap allocation.
    unsafe {
        let out = xy.add(2*N);
        let unit = xy.add(3*N);
        for j in (0..count).step_by(2) {
            v128_store(out.add(j).cast(), f64x2_splat(0.8));
        }
        for _ in 0..14 {
            let index = (seed >> 26) as usize;
            let offset = 0.63 + rand(&mut seed)*0.16;
            let peak = 0.851 + rand(&mut seed)*0.278;
            let x = f64x2_splat(*unit.add(index)*offset);
            let y = f64x2_splat(*unit.add(index+64)*offset);
            let term = f64x2_splat(peak*(peak-2.0*offset));
            for j in (0..count).step_by(2) {
                let dx = v128_load(xy.add(j).cast());
                let dy = v128_load(xy.add(j+count).cast());
                let d = f64x2_add(f64x2_mul(x,dx),f64x2_mul(y,dy));
                let det = f64x2_add(f64x2_mul(d,d),term);
                // For misses or back-facing rays this candidate stays below
                // 0.8 because offset < 0.8 and term is always negative.
                let root = f64x2_sqrt(f64x2_pmax(f64x2_splat(0.0),det));
                let prev = v128_load(out.add(j).cast());
                v128_store(out.add(j).cast(),f64x2_pmax(prev,f64x2_add(d,root)));
            }
        }
        for j in (0..count).step_by(2) {
            let v = v128_load(out.add(j).cast());
            v128_store(out.add(j).cast(),f64x2_mul(v,f64x2_splat(radius)));
        }
    }
}
