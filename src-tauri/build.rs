fn main() {
  // frontendDist ("../dist") is rebuilt fresh by beforeBuildCommand each time,
  // but that alone doesn't tell Cargo's incremental build to recompile this
  // crate — without an explicit watch, a release build can relink with the
  // previous build's already-embedded (and now stale) frontend assets.
  println!("cargo:rerun-if-changed=../dist");
  tauri_build::build()
}
