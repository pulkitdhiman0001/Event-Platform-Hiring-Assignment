-- CreateTable
CREATE TABLE "organization" (
    "id" SERIAL NOT NULL,
    "logoURL" TEXT,
    "organizationName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "hashPassword" TEXT NOT NULL,
    "organization_description" TEXT,

    CONSTRAINT "organization_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "organization_phone_key" ON "organization"("phone");
