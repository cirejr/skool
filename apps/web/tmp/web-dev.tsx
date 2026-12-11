
import React from "react";

const phases = [
    {
        number: "01",
        title: "Comprendre les fondations du Web",
        weeks: "Semaines 1 à 2",
        color: "blue",
        description: "Découvrir comment fonctionne le Web et apprendre à structurer une page.",
        sessions: [
            {
                title: "Introduction au Web & HTML",
                topics: [
                    "Comment fonctionne le Web ?",
                    "Navigateur, serveur et HTTP",
                    "Structure d'un document HTML",
                    "Balises, attributs et éléments sémantiques",
                ],
            },
            {
                title: "HTML : construire des pages",
                topics: [
                    "Liens, images, listes et tableaux",
                    "Formulaires et champs de saisie",
                    "Organisation des pages",
                    "Création d'une première page complète",
                ],
            },
            {
                title: "CSS : donner du style",
                topics: [
                    "Sélecteurs et propriétés CSS",
                    "Couleurs, typographie et espacements",
                    "Box model et unités",
                    "Comprendre la cascade et l'héritage",
                ],
            },
            {
                title: "CSS : mise en page",
                topics: [
                    "Flexbox et CSS Grid",
                    "Responsive design",
                    "Media queries",
                    "Créer une interface adaptée au mobile",
                ],
            },
        ],
    },
    {
        number: "02",
        title: "Rendre les pages interactives",
        weeks: "Semaines 3 à 5",
        color: "violet",
        description: "Découvrir JavaScript et apprendre à manipuler les éléments d'une page.",
        sessions: [
            {
                title: "Les bases de JavaScript",
                topics: [
                    "Variables et types de données",
                    "Conditions et boucles",
                    "Fonctions et portée des variables",
                    "Tableaux et objets",
                ],
            },
            {
                title: "Approfondir JavaScript",
                topics: [
                    "Méthodes des tableaux et objets",
                    "Fonctions fléchées",
                    "Introduction aux méthodes modernes",
                    "Organiser son code",
                ],
            },
            {
                title: "Le DOM",
                topics: [
                    "Comprendre le DOM",
                    "Sélectionner des éléments HTML",
                    "Modifier le contenu et les attributs",
                    "Manipuler les classes et les styles",
                ],
            },
            {
                title: "Événements et formulaires",
                topics: [
                    "Événements et gestion des interactions",
                    "Écouter les actions de l'utilisateur",
                    "Validation des formulaires",
                    "Construire une interface interactive",
                ],
            },
            {
                title: "Asynchrone et échanges de données",
                topics: [
                    "JSON et structuration des données",
                    "Introduction à fetch()",
                    "Promesses et async/await",
                    "Communiquer avec une API",
                ],
            },
            {
                title: "Mini-projet JavaScript",
                topics: [
                    "Concevoir une petite application interactive",
                    "Gérer les données côté navigateur",
                    "Mettre en pratique le DOM et les événements",
                    "Structurer son projet",
                ],
            },
        ],
    },
    {
        number: "03",
        title: "Découvrir le développement côté serveur",
        weeks: "Semaines 6 à 8",
        color: "emerald",
        description: "Comprendre le rôle du serveur et apprendre à traiter les données avec PHP.",
        sessions: [
            {
                title: "Introduction à PHP",
                topics: [
                    "Client et serveur : comprendre les rôles",
                    "Installation et environnement de travail",
                    "Syntaxe et variables PHP",
                    "Conditions, boucles et fonctions",
                ],
            },
            {
                title: "PHP : manipuler les données",
                topics: [
                    "Tableaux et structures de données",
                    "Fonctions et organisation du code",
                    "Inclure et réutiliser des fichiers",
                    "Manipuler les données reçues",
                ],
            },
            {
                title: "Requêtes HTTP et formulaires",
                topics: [
                    "GET et POST",
                    "Récupérer les données d'un formulaire",
                    "Validation côté serveur",
                    "Traiter les erreurs et les réponses",
                ],
            },
            {
                title: "Sessions et authentification",
                topics: [
                    "Comprendre les sessions",
                    "Gestion de l'état utilisateur",
                    "Principes de connexion et déconnexion",
                    "Notions essentielles de sécurité",
                ],
            },
            {
                title: "PHP et organisation d'une application",
                topics: [
                    "Séparer les responsabilités",
                    "Structurer les fichiers",
                    "Réutiliser les composants PHP",
                    "Comprendre le cycle d'une requête",
                ],
            },
            {
                title: "Introduction aux bases de données",
                topics: [
                    "Pourquoi utiliser une base de données ?",
                    "Introduction à SQL et MySQL",
                    "Tables, colonnes et relations",
                    "Requêtes SELECT, INSERT, UPDATE et DELETE",
                ],
            },
        ],
    },
    {
        number: "04",
        title: "Construire une application complète",
        weeks: "Semaines 9 à 12",
        color: "amber",
        description: "Connecter le frontend au backend et construire une application Web fonctionnelle.",
        sessions: [
            {
                title: "PHP et MySQL",
                topics: [
                    "Connexion à une base de données",
                    "Utiliser PDO",
                    "Requêtes préparées",
                    "Lire et enregistrer des données",
                ],
            },
            {
                title: "Construire un CRUD",
                topics: [
                    "Créer et afficher des enregistrements",
                    "Modifier et supprimer des données",
                    "Gérer les formulaires",
                    "Afficher les données dynamiquement",
                ],
            },
            {
                title: "Sécurité et bonnes pratiques",
                topics: [
                    "Valider les données côté serveur",
                    "Éviter les injections SQL",
                    "Protéger les données utilisateur",
                    "Organiser et maintenir son code",
                ],
            },
            {
                title: "Projet final : conception",
                topics: [
                    "Définir les fonctionnalités",
                    "Concevoir les pages et les formulaires",
                    "Préparer la base de données",
                    "Structurer l'application",
                ],
            },
            {
                title: "Projet final : développement",
                topics: [
                    "Développer les interfaces",
                    "Implémenter les fonctionnalités PHP",
                    "Connecter l'application à MySQL",
                    "Tester les différents parcours",
                ],
            },
            {
                title: "Finalisation et présentation",
                topics: [
                    "Corriger et améliorer l'application",
                    "Vérifier les fonctionnalités",
                    "Présenter le projet réalisé",
                    "Faire le bilan des acquis",
                ],
            },
        ],
    },
];

const colors: Record<string, string> = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    violet: "bg-violet-50 text-violet-700 border-violet-100",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
};

function SectionTitle({
    eyebrow,
    title,
    description,
}: {
    eyebrow: string;
    title: string;
    description: string;
}) {
    return (
        <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                {eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                {title}
            </h2>
            <p className="mt-4 leading-7 text-slate-500">{description}</p>
        </div>
    );
}

export default function WebDevelopmentProgram() {
    return (
        <main className="min-h-screen bg-white text-slate-900">
            {/* Hero */}
            <section className="relative overflow-hidden bg-slate-950">
                <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
                <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />

                <div className="relative mx-auto max-w-6xl px-6 py-20 sm:px-10 sm:py-28">
                    <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-blue-200">
                        <span className="h-2 w-2 rounded-full bg-blue-400" />
                        Première édition · Inscriptions ouvertes
                    </div>

                    <div className="max-w-3xl">
                        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                            Formation pratique
                        </p>
                        <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
                            Développement Web,
                            <span className="block text-blue-400">
                                de zéro à une application complète.
                            </span>
                        </h1>
                        <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
                            Comprendre les fondamentaux du Web, apprendre à coder sans
                            framework et construire une véritable application de bout en bout.
                        </p>

                        <div className="mt-10 flex flex-wrap gap-3">
                            {["HTML", "CSS", "JavaScript", "PHP", "MySQL"].map((tech) => (
                                <span
                                    key={tech}
                                    className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>

                        <a
                            href="https://skool-cirejr.netlify.app/register?formation=developpement-web"
                            className="mt-10 inline-flex items-center justify-center rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-500"
                        >
                            Je souhaite m'inscrire <span className="ml-3">→</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* Quick facts */}
            <section className="border-b border-slate-100 bg-white">
                <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-9 sm:grid-cols-4 sm:px-10">
                    {[
                        ["03 mois", "Durée de la formation"],
                        ["04 h", "Par semaine"],
                        ["100 %", "En ligne"],
                        ["15 max.", "Participants"],
                    ].map(([value, label]) => (
                        <div key={label}>
                            <p className="text-2xl font-bold tracking-tight text-slate-950">
                                {value}
                            </p>
                            <p className="mt-1 text-sm text-slate-500">{label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Intro */}
            <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:px-10 md:grid-cols-2 md:items-center">
                <div>
                    <SectionTitle
                        eyebrow="L'approche"
                        title="Comprendre avant d'utiliser."
                        description="Les frameworks et les outils modernes facilitent le développement. Mais pour bien les utiliser, il faut d'abord comprendre ce qui se passe derrière."
                    />
                    <p className="leading-8 text-slate-600">
                        Pendant cette formation, nous allons repartir des bases et
                        progresser étape par étape. Chaque notion sera expliquée puis
                        mise en pratique à travers des exercices et des projets.
                    </p>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
                    <p className="text-sm font-semibold text-slate-500">
                        À la fin de la formation, vous saurez :
                    </p>
                    <ul className="mt-6 space-y-5">
                        {[
                            "Créer des pages Web structurées et responsives.",
                            "Rendre une interface interactive avec JavaScript.",
                            "Comprendre les échanges entre navigateur et serveur.",
                            "Traiter des formulaires et manipuler des données.",
                            "Connecter une application à une base de données.",
                            "Construire et présenter une application Web complète.",
                        ].map((item) => (
                            <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
                                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                                    ✓
                                </span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Curriculum */}
            <section className="bg-slate-50 py-20">
                <div className="mx-auto max-w-6xl px-6 sm:px-10">
                    <SectionTitle
                        eyebrow="Le programme"
                        title="12 semaines pour apprendre à construire."
                        description="Un parcours progressif, des premières balises HTML jusqu'à la réalisation d'une application Web complète."
                    />

                    <div className="space-y-8">
                        {phases.map((phase) => (
                            <article
                                key={phase.number}
                                className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                            >
                                <div className="flex flex-col gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                                    <div className="flex gap-4">
                                        <div
                                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border text-sm font-bold ${colors[phase.color]}`}
                                        >
                                            {phase.number}
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-950">
                                                {phase.title}
                                            </h3>
                                            <p className="mt-1 text-sm text-slate-500">
                                                {phase.description}
                                            </p>
                                        </div>
                                    </div>
                                    <span className="w-fit rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-600">
                                        {phase.weeks}
                                    </span>
                                </div>

                                <div className="grid gap-0 sm:grid-cols-2">
                                    {phase.sessions.map((session, index) => (
                                        <div
                                            key={session.title}
                                            className={`p-6 sm:p-7 ${index % 2 === 0 ? "sm:border-r border-slate-100" : ""
                                                } ${index >= 2 ? "border-t border-slate-100" : ""}`}
                                        >
                                            <div className="mb-4 flex items-center gap-2">
                                                <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-500">
                                                    Séance {index + 1}
                                                </span>
                                            </div>
                                            <h4 className="font-bold text-slate-900">
                                                {session.title}
                                            </h4>
                                            <ul className="mt-4 space-y-2.5">
                                                {session.topics.map((topic) => (
                                                    <li
                                                        key={topic}
                                                        className="flex gap-2 text-sm leading-6 text-slate-500"
                                                    >
                                                        <span className="text-blue-500">•</span>
                                                        {topic}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </article>
                        ))}
                    </div>

                    <p className="mt-6 text-sm text-slate-500">
                        Le programme pourra être ajusté selon le rythme du groupe et la
                        progression des participants.
                    </p>
                </div>
            </section>

            {/* Final project */}
            <section className="mx-auto max-w-6xl px-6 py-20 sm:px-10">
                <div className="overflow-hidden rounded-3xl bg-blue-600 p-8 text-white sm:p-12">
                    <div className="grid gap-10 md:grid-cols-2 md:items-center">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
                                Mise en pratique
                            </p>
                            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                                Pas seulement apprendre. Construire.
                            </h2>
                            <p className="mt-5 leading-7 text-blue-100">
                                Tout au long de la formation, vous mettrez en pratique les
                                notions abordées. Vous terminerez par un projet complet qui
                                mobilisera les technologies étudiées.
                            </p>
                        </div>
                        <div className="rounded-2xl border border-white/20 bg-white/10 p-6">
                            <p className="text-sm font-semibold text-blue-100">
                                Votre projet final mobilisera :
                            </p>
                            <div className="mt-5 grid grid-cols-2 gap-3">
                                {["HTML & CSS", "JavaScript", "PHP", "MySQL"].map((item) => (
                                    <div
                                        key={item}
                                        className="rounded-xl bg-white/10 px-4 py-4 text-center text-sm font-semibold"
                                    >
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Practical info */}
            <section className="bg-slate-50 py-20">
                <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-10 md:grid-cols-2">
                    <div>
                        <SectionTitle
                            eyebrow="Informations pratiques"
                            title="Un format pensé pour apprendre à son rythme."
                            description="Des sessions en direct, des exercices et un accompagnement tout au long du parcours."
                        />
                        <div className="space-y-5">
                            {[
                                ["Format", "100 % en ligne / à distance"],
                                ["Rythme", "2 séances de 2 heures par semaine"],
                                ["Durée", "12 semaines (3 mois)"],
                                ["Début", "Janvier 2027 — date à confirmer"],
                                ["Effectif", "15 participants maximum"],
                            ].map(([label, value]) => (
                                <div
                                    key={label}
                                    className="flex flex-col gap-1 border-b border-slate-200 pb-4 sm:flex-row sm:justify-between"
                                >
                                    <span className="text-sm text-slate-500">{label}</span>
                                    <span className="text-sm font-semibold text-slate-900 sm:text-right">
                                        {value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="h-fit rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                        <p className="text-sm font-semibold text-slate-500">
                            Investissement
                        </p>
                        <div className="mt-3 flex items-baseline gap-2">
                            <span className="text-5xl font-bold tracking-tight text-slate-950">
                                24 900
                            </span>
                            <span className="font-semibold text-slate-500">FCFA / mois</span>
                        </div>
                        <p className="mt-3 text-sm text-slate-500">
                            Soit 74 700 FCFA pour les 3 mois de formation.
                        </p>

                        <div className="my-7 border-t border-slate-100" />

                        <p className="text-sm font-semibold text-slate-900">
                            Ce qui est inclus :
                        </p>
                        <ul className="mt-4 space-y-3 text-sm text-slate-600">
                            {[
                                "24 séances de formation en direct",
                                "Exercices pratiques",
                                "Réalisation d'un projet complet",
                                "Accompagnement pendant la formation",
                            ].map((item) => (
                                <li key={item} className="flex gap-2">
                                    <span className="font-bold text-emerald-600">✓</span>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <a
                            href="https://skool-cirejr.netlify.app/register?formation=developpement-web"
                            className="mt-8 flex w-full items-center justify-center rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-500"
                        >
                            Réserver ma place →
                        </a>
                        <p className="mt-4 text-center text-xs text-slate-400">
                            Places limitées à 15 participants.
                        </p>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-950 px-6 py-10 text-center text-sm text-slate-400">
                <p className="font-semibold text-white">Développement Web</p>
                <p className="mt-2">Apprendre les bases. Comprendre le Web. Construire.</p>
                <p className="mt-6 text-xs text-slate-600">
                    © 2027 — Tous droits réservés.
                </p>
            </footer>
        </main>
    );
}
