import React from "react";

export default function TestPage() {
    return (
        <main
            style={{
                height: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 16,
                background: "#fff",
            }}
            aria-label="test-page"
        >
            <p style={{ margin: 0, fontSize: 18, color: "#111" }}>a test page</p>
        </main>
    );
}