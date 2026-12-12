-- Add SUBADMIN role to User.role CHECK constraint
ALTER TABLE "User" DROP CONSTRAINT IF EXISTS "User_role_check";

ALTER TABLE "User"
  ADD CONSTRAINT "User_role_check"
  CHECK ("role" IN ('AUTHOR', 'REVIEWER', 'ADMIN', 'SUBADMIN'));
