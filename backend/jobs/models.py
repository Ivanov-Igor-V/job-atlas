from typing import TYPE_CHECKING

from django.db import models


class Source(models.Model):
    name = models.CharField(max_length=100, unique=True)
    website = models.URLField()

    objects: models.Manager["Source"] = models.Manager()

    if TYPE_CHECKING:
        jobs: models.Manager["Job"]

    def __str__(self):
        return str(self.name)


class Job(models.Model):
    title = models.CharField(max_length=200)
    company_name = models.CharField(max_length=200)
    original_url = models.URLField()
    publication_date = models.DateTimeField()
    description = models.TextField(blank=True, default="")
    source = models.ForeignKey(
        Source,
        on_delete=models.PROTECT,
        related_name="jobs",
        null=True,
        blank=True,
    )
    external_id = models.CharField(
        max_length=100,
        null=True,
        blank=True,
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["source", "external_id"],
                name="unique_job_per_source",
            ),
        ]

    objects = models.Manager()

    def __str__(self) -> str:
        return str(self.title)


class ImportRun(models.Model):
    class Status(models.TextChoices):
        RUNNING = "running", "Running"
        SUCCESS = "success", "Success"
        FAILED = "failed", "Failed"

    source = models.ForeignKey(
        Source,
        on_delete=models.PROTECT,
        related_name="import_runs",
    )
    started_at = models.DateTimeField(auto_now_add=True)
    finished_at = models.DateTimeField(null=True, blank=True)
    status = models.CharField(
        max_length=50,
        choices=Status.choices,
        default=Status.RUNNING,
    )
    created_count = models.PositiveIntegerField(default=0)
    updated_count = models.PositiveIntegerField(default=0)
    error_message = models.TextField(blank=True, default="")
