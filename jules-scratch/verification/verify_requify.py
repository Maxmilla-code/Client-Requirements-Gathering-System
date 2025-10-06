import re
from playwright.sync_api import sync_playwright, Page, expect

def run_verification(page: Page):
    """
    This script verifies the full user flow of the Requify application.
    """
    # 1. Navigate to the landing page and take a screenshot.
    page.goto("http://localhost:3000/")
    page.screenshot(path="jules-scratch/verification/01_landing_page.png")
    expect(page.get_by_role("heading", name="Simplify How You Collect and Manage Client Requirements.")).to_be_visible()

    # 2. Navigate to the dashboard and take a screenshot of the empty state.
    page.get_by_role("link", name="Get Started").click()
    expect(page).to_have_url("http://localhost:3000/dashboard")
    expect(page.get_by_role("heading", name="Requirement Forms")).to_be_visible()
    page.screenshot(path="jules-scratch/verification/02_dashboard_empty.png")

    # 3. Navigate to the new requirement form.
    page.get_by_role("link", name="New Requirement").click()
    expect(page).to_have_url("http://localhost:3000/new-requirement")
    expect(page.get_by_role("heading", name="New Requirement Form")).to_be_visible()

    # 4. Fill out the form.
    page.get_by_label("Project Name").fill("E-commerce Platform")
    page.get_by_label("Description").fill("An online store for selling handmade goods.")
    page.get_by_label("Scope & Goals").fill("Product listings, shopping cart, and a secure checkout process.")
    page.get_by_placeholder("Feature 1").fill("User authentication")
    page.get_by_role("button", name="Add Feature").click()
    page.get_by_placeholder("Feature 2").fill("Product search")
    page.get_by_role("button", name="Estimated Budget").click()
    page.get_by_role("option", name="$5,000 - $10,000").click()
    page.get_by_role("button", name="Pick a date").click()
    page.get_by_role("button", name="30").click()
    page.screenshot(path="jules-scratch/verification/03_form_filled.png")

    # 5. Submit the form and verify the success screen.
    page.get_by_role("button", name="Submit").click()
    expect(page).to_have_url("http://localhost:3000/submission/success")
    expect(page.get_by_role("heading", name="Submission Successful")).to_be_visible()
    page.screenshot(path="jules-scratch/verification/04_submission_success.png")

    # 6. Go back to the dashboard and verify the new form is listed.
    page.get_by_role("link", name="Back to Dashboard").click()
    expect(page).to_have_url("http://localhost:3000/dashboard")
    expect(page.get_by_role("cell", name="E-commerce Platform")).to_be_visible()
    page.screenshot(path="jules-scratch/verification/05_dashboard_with_form.png")

    # 7. Delete the form and verify it's removed.
    page.get_by_role("button", name="Toggle menu").click()
    page.get_by_role("menuitem", name="Delete").click()
    expect(page.get_by_role("heading", name="Are you sure?")).to_be_visible()
    page.get_by_role("button", name="Delete").click()
    expect(page.get_by_text("No forms yet!")).to_be_visible()
    page.screenshot(path="jules-scratch/verification/06_dashboard_after_delete.png")


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        run_verification(page)
        browser.close()

if __name__ == "__main__":
    main()