insert into public.companies (id, name, industry, hr_email)
values (
  '11111111-1111-4111-8111-111111111111',
  'HireFlow Demo Corp',
  'Software & AI',
  'hr@hireflow-demo.com'
)
on conflict (id) do nothing;

insert into public.jobs (id, company_id, title, description, skills, min_exp, min_score, status)
values (
  '22222222-2222-4222-8222-222222222222',
  '11111111-1111-4111-8111-111111111111',
  'Senior Frontend Engineer',
  'Build and scale modern Next.js and TypeScript web applications for B2B SaaS recruitment workflows.',
  array['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'REST API', 'Playwright'],
  3,
  75,
  'open'
)
on conflict (id) do nothing;
