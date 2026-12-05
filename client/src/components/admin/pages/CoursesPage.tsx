import { useState } from "react";
import { useAdminStore, downloadJson } from "@/lib/admin-store";
import { PageHeader } from "@/components/admin/PageHeader";
import { Modal } from "@/components/admin/Modal";
import {
  BilingualSection,
  BilingualField,
  BilingualTextArea,
  TextField,
} from "@/components/admin/AdminUI";
import type { Course } from "@/repositories/courses.repository";
import { RICH_TEXT_HINT } from "@/lib/rich-text";
import { MediaPicker } from "@/components/admin/MediaPicker";
import { useLanguage } from "@/contexts/language-context";

type Topic = Course["topics"][number];
type BiKey = "title" | "tagline" | "description" | "level";

function emptyCourse(): Course {
  return {
    id: "",
    title: { es: "", en: "" },
    tagline: { es: "", en: "" },
    description: { es: "", en: "" },
    level: { es: "", en: "" },
    image: "",
    brandColor: "",
    topics: [],
    preview: [],
    technologies: [],
    liveUrl: "",
    featured: true,
    order: 0,
  };
}

export default function CoursesPage() {
  const { language } = useLanguage();
  const T = {
    es: {
      title: "Cursos",
      add: "+ Añadir curso",
      untitled: "(sin título)",
      edit: "Editar",
      delete: "Eliminar",
      empty: "Aún no hay cursos.",
      confirmDelete: "¿Eliminar este curso?",
      confirmRemoveTopic: "¿Quitar este tema?",
      addTitle: "Añadir curso",
      editTitle: "Editar curso",
      cancel: "Cancelar",
      apply: "Aplicar",
      course: "Curso",
      id: "ID",
      name: "Título",
      tagline: "Frase corta",
      description: "Descripción",
      level: "Nivel",
      image: "Logo o imagen",
      brandColor: "Color de marca (hex)",
      linksOrder: "Enlace y orden",
      liveUrl: "URL del curso",
      order: "Orden",
      featured: "Destacado",
      technologies: "Tecnologías (separadas por comas)",
      topics: "Temas",
      topic: "Tema",
      remove: "Quitar",
      addTopic: "+ Añadir tema",
      preview: "Líneas de terminal decorativas (una por línea)",
    },
    en: {
      title: "Courses",
      add: "+ Add course",
      untitled: "(untitled)",
      edit: "Edit",
      delete: "Delete",
      empty: "No courses yet.",
      confirmDelete: "Delete this course?",
      confirmRemoveTopic: "Remove this topic?",
      addTitle: "Add course",
      editTitle: "Edit course",
      cancel: "Cancel",
      apply: "Apply",
      course: "Course",
      id: "ID",
      name: "Title",
      tagline: "Tagline",
      description: "Description",
      level: "Level",
      image: "Logo or image",
      brandColor: "Brand color (hex)",
      linksOrder: "Link & order",
      liveUrl: "Course URL",
      order: "Order",
      featured: "Featured",
      technologies: "Technologies (comma-separated)",
      topics: "Topics",
      topic: "Topic",
      remove: "Remove",
      addTopic: "+ Add topic",
      preview: "Decorative terminal lines (one per line)",
    },
  }[language];

  const slice = useAdminStore((state) => state.courses);
  const setCourses = useAdminStore((state) => state.setCourses);
  const [draft, setDraft] = useState<Course[]>(structuredClone(slice));
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [form, setForm] = useState<Course | null>(null);

  const save = async () => {
    setCourses(draft);
    await downloadJson("courses.json", draft);
  };

  const closeModal = () => {
    setEditIndex(null);
    setForm(null);
  };

  const applyForm = () => {
    if (form === null || editIndex === null) return;
    setDraft((prev) =>
      editIndex === -1 ? [...prev, form] : prev.map((item, i) => (i === editIndex ? form : item)),
    );
    closeModal();
  };

  const setField = <K extends keyof Course>(key: K, value: Course[K]) =>
    setForm((prev) => (prev ? { ...prev, [key]: value } : prev));

  const setBi = (key: BiKey, lang: "es" | "en", value: string) =>
    setForm((prev) => (prev ? { ...prev, [key]: { ...prev[key], [lang]: value } } : prev));

  const setTopic = (index: number, lang: "es" | "en", value: string) =>
    setForm((prev) =>
      prev
        ? {
            ...prev,
            topics: prev.topics.map((topic, i) => (i === index ? { ...topic, [lang]: value } : topic)),
          }
        : prev,
    );

  const addTopic = () =>
    setForm((prev) => (prev ? { ...prev, topics: [...prev.topics, { es: "", en: "" } as Topic] } : prev));

  const removeTopic = (index: number) => {
    if (!window.confirm(T.confirmRemoveTopic)) return;
    setForm((prev) => (prev ? { ...prev, topics: prev.topics.filter((_, i) => i !== index) } : prev));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={T.title}
        entity="courses.json"
        value={draft}
        onSave={save}
        actions={
          <button
            type="button"
            className="text-sm font-medium text-accent hover:underline"
            onClick={() => {
              setEditIndex(-1);
              setForm(emptyCourse());
            }}
          >
            {T.add}
          </button>
        }
      />

      <div className="space-y-3">
        {draft.map((item, index) => (
          <div
            key={item.id || index}
            className="flex items-center justify-between gap-4 border border-border rounded-lg bg-card p-4"
          >
            <div className="flex items-center gap-3 min-w-0">
              {item.image ? (
                <img src={item.image} alt="" className="h-9 w-9 shrink-0 rounded-md object-contain bg-background border border-border p-1" />
              ) : null}
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">
                  {item.title.es || item.title.en || item.id || T.untitled}
                </p>
                <p className="text-xs text-muted-foreground truncate">{item.liveUrl}</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                className="text-sm text-accent hover:underline"
                onClick={() => {
                  setEditIndex(index);
                  setForm(structuredClone(draft[index]));
                }}
              >
                {T.edit}
              </button>
              <button
                type="button"
                className="text-sm text-destructive hover:underline"
                onClick={() => {
                  if (window.confirm(T.confirmDelete)) setDraft((prev) => prev.filter((_, i) => i !== index));
                }}
              >
                {T.delete}
              </button>
            </div>
          </div>
        ))}
        {draft.length === 0 ? <p className="text-sm text-muted-foreground">{T.empty}</p> : null}
      </div>

      <Modal
        open={form !== null}
        onClose={closeModal}
        title={editIndex === -1 ? T.addTitle : T.editTitle}
        footer={
          <>
            <button
              type="button"
              className="rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-background"
              onClick={closeModal}
            >
              {T.cancel}
            </button>
            <button
              type="button"
              className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:opacity-90"
              onClick={applyForm}
            >
              {T.apply}
            </button>
          </>
        }
      >
        {form ? (
          <div className="space-y-4">
            <BilingualSection title={T.course}>
              <TextField label={T.id} value={form.id} placeholder="course-slug" onChange={(v) => setField("id", v)} />
              <BilingualField label={T.name} es={form.title.es} en={form.title.en} onChange={(l, v) => setBi("title", l, v)} />
              <BilingualField label={T.tagline} es={form.tagline.es} en={form.tagline.en} onChange={(l, v) => setBi("tagline", l, v)} />
              <BilingualTextArea
                label={T.description}
                es={form.description.es}
                en={form.description.en}
                rows={4}
                hint={RICH_TEXT_HINT}
                onChange={(l, v) => setBi("description", l, v)}
              />
              <BilingualField label={T.level} es={form.level.es} en={form.level.en} onChange={(l, v) => setBi("level", l, v)} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <MediaPicker label={T.image} value={form.image} onChange={(v) => setField("image", v)} />
                <TextField label={T.brandColor} value={form.brandColor ?? ""} placeholder="#f5b700" onChange={(v) => setField("brandColor", v)} />
              </div>
            </BilingualSection>

            <BilingualSection title={T.linksOrder}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <TextField label={T.liveUrl} value={form.liveUrl} placeholder="https://..." onChange={(v) => setField("liveUrl", v)} />
                <TextField label={T.order} value={String(form.order)} placeholder="1" onChange={(v) => setField("order", Number(v) || 0)} />
              </div>
              <label className="flex items-center gap-2 text-sm text-foreground">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-border"
                  checked={form.featured}
                  onChange={(e) => setField("featured", e.target.checked)}
                />
                {T.featured}
              </label>
              <TextField
                label={T.technologies}
                value={form.technologies.join(", ")}
                placeholder="React, TypeScript"
                onChange={(raw) =>
                  setField(
                    "technologies",
                    raw.split(",").map((s) => s.trim()).filter(Boolean),
                  )
                }
              />
            </BilingualSection>

            <BilingualSection title={T.preview}>
              <textarea
                className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm font-mono"
                rows={4}
                value={form.preview.join("\n")}
                onChange={(e) => setField("preview", e.target.value.split("\n"))}
              />
            </BilingualSection>

            <BilingualSection title={T.topics}>
              {form.topics.map((topic, index) => (
                <div key={index} className="border border-border rounded-md p-3 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">
                      {T.topic} #{index + 1}
                    </span>
                    <button type="button" className="text-xs text-destructive hover:underline" onClick={() => removeTopic(index)}>
                      {T.remove}
                    </button>
                  </div>
                  <BilingualField label={T.topic} es={topic.es} en={topic.en} onChange={(l, v) => setTopic(index, l, v)} />
                </div>
              ))}
              <button type="button" className="text-sm text-accent hover:underline" onClick={addTopic}>
                {T.addTopic}
              </button>
            </BilingualSection>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
