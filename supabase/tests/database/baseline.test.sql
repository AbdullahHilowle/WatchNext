begin;
create extension if not exists pgtap with schema extensions;
set local search_path = pg_catalog, extensions;

select plan(1);
select has_schema('public', 'The API schema exists before application migrations');
select * from finish();
rollback;
