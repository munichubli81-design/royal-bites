
import streamlit as st
import streamlit.components.v1 as components
from pathlib import Path

st.set_page_config(
    page_title="Royal Bites | Premium Restaurant",
    page_icon="🍽️",
    layout="wide"
)

st.markdown("""
<style>
header, footer, [data-testid="stToolbar"] {
    visibility: hidden;
}
.stApp {
    background: #111111;
}
.block-container {
    padding: 0;
    max-width: 100%;
}
</style>
""", unsafe_allow_html=True)

html_file = Path(__file__).parent / "index.html"

if html_file.exists():
    html = html_file.read_text(encoding="utf-8")
    components.html(
        html,
        height=1200,
        scrolling=True
    )
else:
    st.error("index.html file not found!")
    st.info("Please keep app.py and index.html in the same folder.")

