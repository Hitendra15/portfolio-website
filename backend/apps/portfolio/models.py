from django.core.exceptions import ValidationError
from django.db import models


class SiteProfile(models.Model):
    """Personal details and introduction text. Only one row is allowed."""

    name = models.CharField(max_length=100)
    role = models.CharField(max_length=150)
    experience = models.CharField(max_length=50, blank=True, help_text='For example "4 years".')
    summary = models.TextField(help_text="Short introduction shown in the hero section.")
    about = models.TextField(blank=True, help_text="Leave a blank line between paragraphs.")
    availability = models.CharField(max_length=150, blank=True, help_text="Leave empty to hide it.")

    location = models.CharField(max_length=150, blank=True)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True, help_text="Digits with country code. Used for WhatsApp.")
    github_url = models.URLField(blank=True)
    linkedin_url = models.URLField(blank=True)

    photo_url = models.CharField(max_length=300, blank=True, help_text="Full URL or a path in the frontend's public folder.")
    resume_url = models.CharField(max_length=300, blank=True, help_text="Full URL or a path in the frontend's public folder.")

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "site profile"
        verbose_name_plural = "site profile"

    def clean(self):
        if SiteProfile.objects.exclude(pk=self.pk).exists():
            raise ValidationError("A site profile already exists. Edit that one instead.")

    def __str__(self):
        return self.name


class Project(models.Model):
    name = models.CharField(max_length=150)
    slug = models.SlugField(unique=True)
    category = models.CharField(max_length=100)
    description = models.TextField()
    detail = models.TextField(blank=True)

    technologies = models.JSONField(default=list, blank=True)

    github_url = models.URLField(blank=True)
    live_url = models.URLField(blank=True)
    image_url = models.CharField(
        max_length=300, blank=True,
        help_text="Screenshot: a full URL, or a path in the frontend's public folder such as /projects/shop.webp.",
    )
    highlights = models.JSONField(
        default=list, blank=True, help_text='Key features, e.g. ["Live chat", "JWT login"].',
    )

    featured = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    display_order = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["display_order", "-created_at"]

    def __str__(self):
        return self.name


class Service(models.Model):
    title = models.CharField(max_length=150)
    description = models.TextField()
    technologies = models.JSONField(default=list, blank=True)

    icon = models.CharField(max_length=50, blank=True)
    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["display_order", "id"]

    def __str__(self):
        return self.title


class SkillCategory(models.Model):
    title = models.CharField(max_length=100)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["display_order", "id"]

    def __str__(self):
        return self.title


class Skill(models.Model):
    category = models.ForeignKey(
        SkillCategory,
        on_delete=models.CASCADE,
        related_name="skills"
    )
    name = models.CharField(max_length=100)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["display_order", "id"]
        unique_together = ("category", "name")

    def __str__(self):
        return self.name


class Experience(models.Model):
    company = models.CharField(max_length=150)
    role = models.CharField(max_length=150)
    location = models.CharField(max_length=100, blank=True)

    start_date = models.DateField()
    end_date = models.DateField(null=True, blank=True)

    description = models.TextField()
    highlights = models.JSONField(default=list, blank=True)
    technologies = models.JSONField(default=list, blank=True)

    is_current = models.BooleanField(default=False)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["-start_date", "display_order"]

    def __str__(self):
        return f"{self.company} - {self.role}"


class Education(models.Model):
    degree = models.CharField(max_length=150)
    institute = models.CharField(max_length=200)

    start_year = models.PositiveIntegerField()
    end_year = models.PositiveIntegerField()

    description = models.TextField(blank=True)

    class Meta:
        ordering = ["-end_year"]

    def __str__(self):
        return self.degree
