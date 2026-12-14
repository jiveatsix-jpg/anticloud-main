"""Genera docs/AntiCloud-Guia.pdf a partir del contenido de este script.
Fuente de verdad del contenido: components/Toolbar.tsx y components/DraggableItem.tsx
(los textos de ayuda que ya muestra la propia app). Volver a correr este script
cada vez que cambien las funciones de la app, para que la guía no quede desactualizada.

Uso: python docs/generate_guide_pdf.py
"""
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, HRFlowable
)
import os

OUT_PATH = os.path.join(os.path.dirname(__file__), "AntiCloud-Guia.pdf")

INDIGO = colors.HexColor("#4f46e5")
SLATE_DARK = colors.HexColor("#1e293b")
SLATE = colors.HexColor("#475569")
BG_PANEL = colors.HexColor("#f1f5f9")

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(
    name="CoverTitle", fontName="Helvetica-Bold", fontSize=30, leading=36,
    textColor=INDIGO, alignment=TA_CENTER, spaceAfter=10,
))
styles.add(ParagraphStyle(
    name="CoverSubtitle", fontName="Helvetica", fontSize=13, leading=17,
    textColor=SLATE, alignment=TA_CENTER, spaceAfter=4,
))
styles.add(ParagraphStyle(
    name="SectionTitle", fontName="Helvetica-Bold", fontSize=16, leading=20,
    textColor=colors.white, backColor=SLATE_DARK,
    leftIndent=0, spaceBefore=4, spaceAfter=10,
    borderPadding=(6, 8, 6, 8),
))
styles.add(ParagraphStyle(
    name="SubTitle", fontName="Helvetica-Bold", fontSize=11.5, leading=15,
    textColor=INDIGO, spaceBefore=10, spaceAfter=4,
))
styles.add(ParagraphStyle(
    name="Body", parent=styles["Normal"], fontName="Helvetica", fontSize=9.7,
    leading=14, spaceAfter=4,
))
styles.add(ParagraphStyle(
    name="ItemName", fontName="Helvetica-Bold", fontSize=9.7, textColor=SLATE_DARK,
))
styles.add(ParagraphStyle(
    name="ItemDesc", parent=styles["Normal"], fontName="Helvetica", fontSize=9.3,
    leading=13, textColor=SLATE,
))

story = []

# ---------- Portada ----------
story.append(Spacer(1, 70))
story.append(Paragraph("ANTICLOUD", styles["CoverTitle"]))
story.append(Paragraph("Guía de la aplicación", styles["CoverSubtitle"]))
story.append(Spacer(1, 10))
story.append(HRFlowable(width="40%", thickness=2, color=INDIGO, hAlign="CENTER"))
story.append(Spacer(1, 24))
story.append(Paragraph(
    "Pizarra digital interactiva con estética pixel art, parte del ecosistema Ma'hai.",
    ParagraphStyle(name="CoverLine", parent=styles["Body"], alignment=TA_CENTER, fontSize=11),
))
story.append(Spacer(1, 200))
story.append(Paragraph(
    "Esta guía describe todas las funciones de AntiCloud organizadas tal como aparecen "
    "en su propio menú superior: Pizarra, Añadir, Música, Edición, Vista, Exportar y Ayuda.",
    ParagraphStyle(name="CoverFoot", parent=styles["Body"], alignment=TA_CENTER, textColor=SLATE),
))
story.append(PageBreak())


def section(title):
    story.append(Paragraph(title, styles["SectionTitle"]))


def item(name, desc):
    story.append(Paragraph(name, styles["ItemName"]))
    story.append(Paragraph(desc, styles["ItemDesc"]))
    story.append(Spacer(1, 5))


def sub(title):
    story.append(Paragraph(title, styles["SubTitle"]))


# ---------- Qué es AntiCloud ----------
section("¿Qué es AntiCloud?")
story.append(Paragraph(
    "AntiCloud es una pizarra digital de uso libre: un lienzo infinito donde arrastrar, "
    "personalizar y organizar elementos con estética pixel art. No impone una estructura "
    "fija — sirve tanto para tomar notas visuales, armar tableros de referencia, practicar "
    "acordes de guitarra, o simplemente anotar ideas sueltas con contadores, temporizadores "
    "y checklists.",
    styles["Body"],
))
story.append(Paragraph(
    "Se puede trabajar con varias pizarras a la vez (una por proyecto, por ejemplo) y "
    "cambiar entre ellas desde el menú <b>Pizarra</b>, que muestra una miniatura en vivo "
    "de cada una.",
    styles["Body"],
))
story.append(Spacer(1, 6))

# ---------- Pizarra ----------
section("Pizarra — gestión de pizarras")
story.append(Paragraph(
    "Gestioná tus pizarras: creá una nueva, cambiá de una a otra, ajustala o eliminala.",
    styles["Body"],
))
item("Miniaturas de pizarras", "El menú muestra una grilla con una miniatura de cada pizarra abierta (con su propio fondo), y marca con un borde la que está activa. Un clic cambia de pizarra al instante.")
item("Nueva Pizarra", "Crea una pizarra nueva y en blanco, eligiendo primero su tamaño.")
item("Ajustes de Pizarra", "Abre la configuración de la pizarra actual.")
item("Eliminar Pizarra", "Elimina la pizarra actual. No se puede deshacer. (Solo visible si hay más de una pizarra.)")

# ---------- Añadir ----------
section("Añadir — elementos del pizarrón")
story.append(Paragraph("Agregá elementos nuevos al pizarrón: cajas, marcos, ilustraciones, sprites y más.", styles["Body"]))
item("Caja", "Una caja de texto editable en blanco.")
item("Marco", "Un marco decorativo para encuadrar otros elementos.")
item("Ilustración", "Abre la galería para agregar una ilustración (imagen grande) al pizarrón.")
item("Sprite", "Abre la galería para agregar un sprite (imagen pequeña) al pizarrón.")
item("Contador", "Un contador numérico que se puede incrementar o decrementar con un clic.")
item("Temporizador", "Un temporizador con modo cronómetro o cuenta regresiva.")
item("Reloj", "Muestra la hora actual del sistema (HH:MM:SS), actualizada cada segundo.")
item("Archivo", "Una nota de texto con formato de archivo.")
item("Checkbox", "Una casilla de verificación, para usar como tarea con tilde.")
item("Texto Plano", "Texto simple, sin caja ni fondo.")

# ---------- Música ----------
section("Música — acordes de guitarra")
story.append(Paragraph("Agregá acordes o una progresión armónica completa al pizarrón.", styles["Body"]))
sub("Añadir Acorde")
story.append(Paragraph(
    "Abre un selector de tónica (las 12 notas) y sufijo (mayor, menor, 7ma, maj7, sus2, "
    "sus4, dim, aug, 6ta, 9na, add9, add11, y sus variantes menores), con filtros rápidos "
    "y buscador por nombre.",
    styles["ItemDesc"],
))
story.append(Spacer(1, 3))
story.append(Paragraph(
    "Al elegir un acorde, AntiCloud ya arma automáticamente su diagrama de digitación "
    "(qué traste pisa cada cuerda y con qué dedo), usando esta prioridad:",
    styles["ItemDesc"],
))
story.append(Spacer(1, 3))
data = [
    ["Tipo de acorde", "Origen de la digitación"],
    ["Mayor / menor / 7ma dominante (las 12 tónicas)", "Formas verificadas a mano"],
    ["sus2, sus4, maj7, m7, dim, aug, 6ta, m6, 9na,\nm9, maj9, add9, madd9", "Base de datos de digitaciones reales (chords-db)"],
    ["add11, madd11", "Generadas automáticamente a partir de la teoría musical"],
]
t = Table(data, colWidths=[75 * mm, 85 * mm])
t.setStyle(TableStyle([
    ("BACKGROUND", (0, 0), (-1, 0), SLATE_DARK),
    ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
    ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
    ("FONTNAME", (0, 1), (-1, -1), "Helvetica"),
    ("FONTSIZE", (0, 0), (-1, -1), 8.5),
    ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, BG_PANEL]),
    ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
    ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
    ("TOPPADDING", (0, 0), (-1, -1), 5),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
    ("LEFTPADDING", (0, 0), (-1, -1), 6),
]))
story.append(t)
story.append(Spacer(1, 6))
story.append(Paragraph(
    "En cualquier caso, el diagrama siempre se puede corregir a mano: el botón sobre el "
    "acorde en el pizarrón abre un editor con las 6 cuerdas donde se elige, traste por "
    "traste, qué se pisa y con qué dedo, además de marcar cejillas. El estilo visual del "
    "diagrama y su editor sigue la estética LCARS (la interfaz de Star Trek).",
    styles["ItemDesc"],
))
story.append(Spacer(1, 4))
sub("Armonización")
story.append(Paragraph("Abre el asistente para agregar una progresión de acordes completa (por tonalidad y grados).", styles["ItemDesc"]))

# ---------- Acciones por elemento ----------
section("Acciones sobre cada elemento")
story.append(Paragraph(
    "Al seleccionar cualquier elemento del pizarrón aparece una barra de acciones encima. "
    "No todas las acciones están disponibles para todos los tipos de elemento.",
    styles["Body"],
))
item("Editar Texto / Cambiar Estilo del Marco", "Edita el contenido de texto del elemento, o el estilo visual si es un marco.")
item("Notas", "Abre un cuadro de notas asociado a ese elemento.")
item("Duplicar Elemento", "Crea una copia del elemento.")
item("Enviar al Fondo", "Manda el elemento detrás de los demás.")
item("Enlazar con...", "Dibuja una conexión visual entre este elemento y otro que se elija a continuación.")
item("Guardar en Inventario / Quitar del Inventario", "Guarda una copia reutilizable del elemento en el inventario, o la quita de ahí.")
item("Eliminar Elemento", "Borra el elemento del pizarrón.")
item("Aumentar / Disminuir Contador", "En un Contador: suma o resta uno a su valor.")
item("Subir / Bajar Tonalidad", "En un acorde musical: lo transporta medio tono arriba o abajo, recalculando su digitación.")
item("Ver / Ocultar / Crear Diagrama de Acorde", "En un acorde musical: muestra, oculta o abre el editor del diagrama de digitación.")
item("Reiniciar", "En un Temporizador: lo vuelve a cero.")
item("Descargar Archivo", "En una nota de tipo Archivo: la descarga como archivo de texto.")

# ---------- Edición ----------
section("Edición — herramientas de edición")
story.append(Paragraph("Selección múltiple, capas, inventario, duplicar, copiar/pegar, agrupar.", styles["Body"]))
item("Modo Selección", "Activa la selección múltiple: click y arrastre para elegir varios elementos a la vez.")
item("Capas", "Abre el panel de capas para ordenar los elementos del pizarrón.")
item("Inventario", "Abre el inventario de elementos guardados para reutilizar.")
item("Duplicar / Eliminar", "Duplica o elimina los elementos seleccionados.")
item("Copiar / Pegar", "Copia los elementos seleccionados al portapapeles interno, o pega los ya copiados.")
item("Agrupar / Desagrupar", "Agrupa varios elementos para moverlos juntos, o separa un grupo en sus piezas.")

story.append(PageBreak())

# ---------- Vista ----------
section("Vista — apariencia")
story.append(Paragraph("Ajustá cómo se ve la aplicación: fondo, cuadrícula, tema de color y modo móvil.", styles["Body"]))
item("Cambiar Fondo", "Elegí una imagen para usar de fondo del pizarrón.")
item("Mostrar / Ocultar Cuadrícula", "Muestra u oculta la cuadrícula de referencia para alinear elementos.")
item("Cambiar Tema", "Cambia la paleta de colores visual de la aplicación.")
item("Modo Móvil / Escritorio", "Cambia a un diseño compacto pensado para pantallas táctiles, o vuelve al diseño completo de escritorio.")

# ---------- Exportar ----------
section("Exportar — guardar y compartir")
story.append(Paragraph("Exportá el pizarrón como imagen, o guardá/cargá todos los datos de la app.", styles["Body"]))
item("Captura Completa", "Descarga una imagen PNG de todo el pizarrón.")
item("Seleccionar Área", "Elegí un área específica del pizarrón para exportar como imagen.")
item("Guardar a Disquete", "Descarga todos los datos de la app (pizarras, imágenes, ajustes) como un archivo .anticloud.")
item("Cargar de Disquete", "Carga datos guardados desde un archivo .anticloud, reemplazando el estado actual.")
item("Guardados de Pizarra", "Guarda copias de una pizarra dentro de la app, o exportá/importá una pizarra individual como archivo .anticloud-board, sin reemplazar las demás.")

# ---------- Ayuda ----------
section("Ayuda")
story.append(Paragraph("Tutorial guiado, Modo Info y espacio de sugerencias.", styles["Body"]))
item("Ver Tutorial", "Vuelve a mostrar el tutorial guiado paso a paso de la aplicación.")
item("Modo Info", "Mientras está activo, al pasar el mouse por cualquier botón aparece un cuadro explicando qué hace.")
item("Sugerencias / Notas", "Abre un espacio para dejar sugerencias o notas sobre la app.")

story.append(Spacer(1, 16))
story.append(HRFlowable(width="100%", thickness=0.6, color=colors.HexColor("#cbd5e1")))
story.append(Spacer(1, 6))
story.append(Paragraph(
    "Ma'hai — AntiCloud. Guía generada automáticamente a partir de los textos de ayuda "
    "de la propia aplicación.",
    ParagraphStyle(name="Footer", parent=styles["Body"], fontSize=8, textColor=SLATE, alignment=TA_CENTER),
))

doc = SimpleDocTemplate(
    OUT_PATH, pagesize=A4,
    topMargin=18 * mm, bottomMargin=16 * mm, leftMargin=20 * mm, rightMargin=20 * mm,
    title="AntiCloud — Guía de la aplicación",
)
doc.build(story)
print(f"OK: {OUT_PATH}")
