import { Apple, Clock3, Utensils, UserRound, Info } from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { fitnessService } from "../../services/fitnessService";

export default function MemberNutrition() {
  const auth = useAuth();
  const { language, isRtl, formatNumber } = useLanguage();
  const memberId = auth.user?.id || auth.currentUser?.id || "member-1";

  const plan = fitnessService.getNutritionPlan(memberId, language);

  if (!plan) {
    return (
      <div className="fitness-empty">
        <Apple size={42} />
        <h2>
          {isRtl ? "هنوز برنامه غذایی ندارید" : "No Nutrition Plan Assigned Yet"}
        </h2>
        <p>
          {isRtl
            ? "پس از ثبت برنامه توسط مربی، اینجا می‌توانید آن را مشاهده کنید."
            : "Once your coach sets up your meal schedule, you can view it here."}
        </p>
      </div>
    );
  }

  return (
    <div className="fitness-page">
      <div className="fitness-page-heading">
        <div>
          <span className="member-eyebrow">
            {isRtl ? "تغذیه و سبک زندگی" : "Nutrition & Lifestyle"}
          </span>
          <h1>{isRtl ? "برنامه غذایی من" : "My Nutrition Plan"}</h1>
          <p>
            {isRtl
              ? "وعده‌های غذایی ثبت‌شده برای شما"
              : "Daily meals and dietary notes tailored to your training routine"}
          </p>
        </div>

        <div className="fitness-heading-icon">
          <Apple size={30} />
        </div>
      </div>

      <section className="fitness-plan-banner nutrition-banner">
        <div>
          <span className="fitness-plan-label">
            {isRtl ? "برنامه ثبت‌شده" : "Active Meal Plan"}
          </span>
          <h2>{plan.title}</h2>
          <p>{plan.description}</p>

          <div className="fitness-plan-meta">
            <span>
              <UserRound size={16} />
              {isRtl
                ? `تنظیم‌کننده: ${plan.trainerName}`
                : `Prepared by: ${plan.trainerName}`}
            </span>

            <span>
              <Utensils size={16} />
              {isRtl
                ? `${formatNumber(plan.meals.length)} وعده غذایی`
                : `${formatNumber(plan.meals.length)} Daily Meals`}
            </span>
          </div>
        </div>
      </section>

      <section className="fitness-content-card">
        <div className="fitness-section-title">
          <div>
            <h2>{isRtl ? "وعده‌های روزانه" : "Daily Meal Schedule"}</h2>
            <p>
              {isRtl
                ? "ترتیب وعده‌ها و توضیحات هرکدام"
                : "Meal timings, recommended foods, and coaching notes"}
            </p>
          </div>
        </div>

        <div className="nutrition-meal-list">
          {plan.meals.map((meal, index) => (
            <article className="nutrition-meal" key={meal.id}>
              <div className="nutrition-meal-index">
                {formatNumber(index + 1)}
              </div>

              <div className="nutrition-meal-content">
                <div className="nutrition-meal-header">
                  <div>
                    <h3>{meal.name}</h3>
                    <span>
                      <Clock3 size={14} />
                      {meal.time}
                    </span>
                  </div>
                </div>

                <div className="nutrition-food-list">
                  {meal.foods.map((food, foodIndex) => (
                    <span key={`${meal.id}-${foodIndex}`}>
                      <Apple size={14} />
                      {food}
                    </span>
                  ))}
                </div>

                <p className="nutrition-meal-note">{meal.note}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="fitness-note">
        <Info size={18} />
        <p>
          {isRtl
            ? "این برنامه صرفاً نمونه آموزشی است و جایگزین برنامه تخصصی تغذیه یا توصیه پزشکی نیست. نیازهای غذایی افراد باید به‌صورت اختصاصی ارزیابی شود."
            : "This plan is an educational sample and does not replace professional medical or dietetic advice. Individual nutritional needs should be evaluated personally."}
        </p>
      </div>
    </div>
  );
}