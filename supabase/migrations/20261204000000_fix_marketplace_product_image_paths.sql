BEGIN;

UPDATE public.marketplace_inventory
SET image_url = regexp_replace(image_url, '^/Brukina-Marketplace/', '/')
WHERE image_url LIKE '/Brukina-Marketplace/%';

COMMIT;
