import { notFound } from "next/navigation";
import ResourceGrid from "@/components/ResourceGrid";
import Footer from "@/components/Footer";
import { categories, getCategory } from "@/data/categories";

type Props = { params: { category: string } };

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export function generateMetadata({ params }: Props) {
  const category = getCategory(params.category);
  return {
    title: category
      ? `${category.label} Resources | Dezign Shelf`
      : "Category Not Found",
    description: category?.description,
  };
}

export default function CategoryPage({ params }: Props) {
  const category = getCategory(params.category);
  if (!category) notFound();

  return (
    <>
      <header className="hero hero-category">
        <div className="hero-announcement">
          <span>Category Directory</span>
        </div>
        <h1 className="hero-title">{category.label}</h1>
        {category.description && (
          <p className="hero-subtitle">{category.description}</p>
        )}
      </header>

      <ResourceGrid categorySlug={category.slug} />

      <Footer />
    </>
  );
}
