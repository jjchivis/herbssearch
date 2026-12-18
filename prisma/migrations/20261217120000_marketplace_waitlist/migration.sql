-- Marketplace waitlist, newsletter and consumer survey. Additive only: new
-- tables, nothing existing is changed.
-- CreateTable
CREATE TABLE "Subscriber" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "firstName" TEXT,
    "source" TEXT NOT NULL,
    "utmSource" TEXT,
    "utmMedium" TEXT,
    "utmCampaign" TEXT,
    "referrerHost" TEXT,
    "launchNotify" BOOLEAN NOT NULL DEFAULT false,
    "waitlistJoinedAt" TIMESTAMP(3),
    "marketingConsent" BOOLEAN NOT NULL DEFAULT false,
    "marketingConsentAt" TIMESTAMP(3),
    "marketingConsentSource" TEXT,
    "marketingConsentVersion" TEXT,
    "pendingLaunchNotify" BOOLEAN NOT NULL DEFAULT false,
    "pendingMarketingConsent" BOOLEAN NOT NULL DEFAULT false,
    "emailVerifiedAt" TIMESTAMP(3),
    "confirmationSentAt" TIMESTAMP(3),
    "unsubscribedAt" TIMESTAMP(3),
    "surveyCompletedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Subscriber_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SurveyResponse" (
    "id" TEXT NOT NULL,
    "subscriberId" TEXT,
    "productCategories" TEXT[],
    "productOther" TEXT,
    "botanicals" TEXT[],
    "botanicalsOther" TEXT,
    "purchaseFrequency" TEXT,
    "priorities" TEXT[],
    "priceRange" TEXT,
    "channels" TEXT[],
    "channelsOther" TEXT,
    "source" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SurveyResponse_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SurveyStart" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt" TIMESTAMP(3),

    CONSTRAINT "SurveyStart_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FormRateLimit" (
    "key" TEXT NOT NULL,
    "count" INTEGER NOT NULL,
    "resetAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FormRateLimit_pkey" PRIMARY KEY ("key")
);

-- CreateIndex
CREATE UNIQUE INDEX "Subscriber_email_key" ON "Subscriber"("email");

-- CreateIndex
CREATE INDEX "Subscriber_createdAt_idx" ON "Subscriber"("createdAt");

-- CreateIndex
CREATE INDEX "Subscriber_source_idx" ON "Subscriber"("source");

-- CreateIndex
CREATE UNIQUE INDEX "SurveyResponse_subscriberId_key" ON "SurveyResponse"("subscriberId");

-- CreateIndex
CREATE INDEX "SurveyResponse_createdAt_idx" ON "SurveyResponse"("createdAt");

-- CreateIndex
CREATE INDEX "SurveyStart_createdAt_idx" ON "SurveyStart"("createdAt");

-- CreateIndex
CREATE INDEX "FormRateLimit_resetAt_idx" ON "FormRateLimit"("resetAt");

-- AddForeignKey
ALTER TABLE "SurveyResponse" ADD CONSTRAINT "SurveyResponse_subscriberId_fkey" FOREIGN KEY ("subscriberId") REFERENCES "Subscriber"("id") ON DELETE SET NULL ON UPDATE CASCADE;

