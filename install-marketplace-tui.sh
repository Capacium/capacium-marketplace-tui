#!/usr/bin/env bash
set -euo pipefail

VERSION="${CAPACIUM_TUI_VERSION:-v0.1.0}"
INSTALL_DIR="${CAPACIUM_TUI_INSTALL_DIR:-$HOME/.local/bin}"
TARBALL_URL="https://github.com/Capacium/capacium-marketplace-tui/archive/refs/tags/${VERSION}.tar.gz"
TMP_DIR="$(mktemp -d)"

cleanup() { rm -rf "$TMP_DIR"; }
trap cleanup EXIT

# Check Node.js
if ! command -v node &>/dev/null; then
    echo "Error: Node.js >=18 is required but not found."
    echo "Install Node.js: https://nodejs.org/en/download/"
    echo "Or via package manager: apt install nodejs / dnf install nodejs / brew install node"
    exit 1
fi

NODE_VERSION=$(node -v | sed 's/v//' | cut -d. -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "Error: Node.js >=18 required, found v$(node -v)"
    exit 1
fi

echo "Installing Capacium Marketplace TUI ${VERSION}..."
echo "  → Downloading from GitHub..."
curl -sSL "$TARBALL_URL" -o "$TMP_DIR/tui.tar.gz"

echo "  → Extracting..."
tar xzf "$TMP_DIR/tui.tar.gz" -C "$TMP_DIR"
SRC_DIR=$(ls -d "$TMP_DIR"/capacium-marketplace-tui-*/)

mkdir -p "$INSTALL_DIR"

# The TUI ships pre-built NCC bundle in dist/ncc/
if [ -f "$SRC_DIR/dist/ncc/index.js" ]; then
    mkdir -p "$HOME/.capacium/tui/lib"
    cp -r "$SRC_DIR/dist/ncc/"* "$HOME/.capacium/tui/lib/"
    
    cat > "$INSTALL_DIR/capacium-marketplace-tui" << 'WRAPPER'
#!/usr/bin/env bash
exec node "$HOME/.capacium/tui/lib/index.js" "$@"
WRAPPER
    chmod +x "$INSTALL_DIR/capacium-marketplace-tui"
    echo "  ✅ Installed to $INSTALL_DIR/capacium-marketplace-tui"
else
    echo "  → Building from source with npm..."
    cd "$SRC_DIR"
    npm install --include=dev --silent 2>/dev/null
    npx --yes ncc build src/index.js -o dist/ncc
    cp dist/ncc/index.js "$INSTALL_DIR/capacium-marketplace-tui-node"
    chmod +x "$INSTALL_DIR/capacium-marketplace-tui"
    echo "  ✅ Built and installed to $INSTALL_DIR/capacium-marketplace-tui"
fi

# PATH reminder
if ! echo "$PATH" | grep -q "$INSTALL_DIR"; then
    echo ""
    echo "  ⚠️  Add $INSTALL_DIR to your PATH:"
    echo "     echo 'export PATH=\"$INSTALL_DIR:\$PATH\"' >> ~/.bashrc"
    echo ""
fi

echo "  Run: capacium-marketplace-tui"
echo "  Done."
