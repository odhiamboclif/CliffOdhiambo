// Diet plan data for different nutritional groups
const dietPlans = {
    omnivore: {
        vegetarian: false,
        vegan: false,
        proteins: [
            'Chicken breast, Turkey, Lean beef',
            'Fish - Salmon, Tuna, Mackerel',
            'Eggs and egg whites',
            'Dairy - Greek yogurt, cottage cheese',
            'Legumes - beans, lentils',
            'Nuts and seeds - almonds, peanuts'
        ],
        carbs: [
            'Brown rice, Oats, Quinoa',
            'Sweet potatoes, Whole wheat bread',
            'Fruits - bananas, berries, apples',
            'Vegetables - broccoli, spinach, carrots',
            'Pasta - whole wheat'
        ],
        fats: [
            'Olive oil, Avocado oil',
            'Avocados, Nuts and seeds',
            'Fatty fish - omega-3s',
            'Dark chocolate - 70%+ cocoa',
            'Coconut oil - in moderation'
        ]
    },
    vegetarian: {
        vegetarian: true,
        vegan: false,
        proteins: [
            'Eggs and egg whites',
            'Dairy - Greek yogurt, cottage cheese, milk',
            'Paneer, Tofu, Tempeh',
            'Legumes - chickpeas, lentils, beans',
            'Nuts - almonds, cashews, walnuts',
            'Seeds - pumpkin, sunflower, hemp'
        ],
        carbs: [
            'Brown rice, Oats, Quinoa, Barley',
            'Sweet potatoes, Whole wheat bread',
            'Fruits - bananas, berries, apples, oranges',
            'Vegetables - broccoli, spinach, bell peppers',
            'Whole grain pasta'
        ],
        fats: [
            'Olive oil, Coconut oil',
            'Avocados, Nuts and seeds',
            'Tahini, Nut butters',
            'Dark chocolate - 70%+ cocoa',
            'Dairy fats - ghee, butter - moderation'
        ]
    },
    vegan: {
        vegetarian: true,
        vegan: true,
        proteins: [
            'Tofu, Tempeh, Edamame',
            'Legumes - chickpeas, lentils, beans, peas',
            'Nuts - almonds, cashews, walnuts, peanuts',
            'Seeds - hemp, pumpkin, sunflower, chia',
            'Whole grains - quinoa, buckwheat, amaranth',
            'Plant-based protein - pea protein, hemp protein'
        ],
        carbs: [
            'Brown rice, Oats, Quinoa, Barley, Millet',
            'Sweet potatoes, Whole wheat bread, Rye',
            'Fruits - bananas, berries, apples, dates, coconut',
            'Vegetables - broccoli, spinach, kale, carrots, beets',
            'Whole grain pasta, Legumes'
        ],
        fats: [
            'Olive oil, Coconut oil, Avocado oil',
            'Avocados, Nuts and seeds',
            'Tahini, Nut butters, Seed butters',
            'Dark chocolate - 70%+ cocoa, dairy-free',
            'Flaxseeds, Chia seeds'
        ]
    },
    keto: {
        vegetarian: false,
        vegan: false,
        proteins: [
            'Fatty cuts of beef, Pork, Lamb',
            'Fatty fish - Salmon, Mackerel, Sardines',
            'Eggs and egg yolks',
            'Dairy - Cheese, full-fat yogurt, butter',
            'Nuts - macadamia, pecans, walnuts',
            'Seeds - pumpkin, sunflower'
        ],
        carbs: [
            'Low-carb vegetables - spinach, kale, broccoli',
            'Leafy greens - lettuce, arugula',
            'Cauliflower rice, Zucchini noodles',
            'Asparagus, Brussels sprouts, Bell peppers',
            'Avocados, Olives'
        ],
        fats: [
            'Olive oil, Coconut oil, Avocado oil',
            'Butter, Ghee, Lard',
            'Avocados, Nuts and seeds',
            'Fatty fish, Egg yolks',
            'Cream, Full-fat dairy'
        ]
    },
    mediterranean: {
        vegetarian: false,
        vegan: false,
        proteins: [
            'Fish and seafood - priority',
            'Moderate poultry',
            'Eggs, Dairy - cheese, yogurt',
            'Legumes - beans, lentils, chickpeas',
            'Nuts and seeds',
            'Limited red meat'
        ],
        carbs: [
            'Whole grains - brown rice, whole wheat, oats',
            'Fruits - olives, grapes, figs, dates',
            'Vegetables - tomatoes, cucumbers, eggplant',
            'Leafy greens, Beans',
            'Whole grain bread'
        ],
        fats: [
            'Olive oil - primary fat source',
            'Nuts and seeds',
            'Fish oils - omega-3s',
            'Moderate dairy fats',
            'Avocados'
        ]
    },
    lowfat: {
        vegetarian: false,
        vegan: false,
        proteins: [
            'Skinless chicken and turkey',
            'Lean fish - cod, tilapia, flounder',
            'Egg whites',
            'Low-fat dairy - skim milk, low-fat yogurt',
            'Legumes - beans, lentils',
            'Plant-based proteins'
        ],
        carbs: [
            'Brown rice, Oats, Whole wheat',
            'Sweet potatoes, Regular potatoes',
            'Fruits - all types',
            'Vegetables - all types',
            'Whole grain bread and pasta'
        ],
        fats: [
            'Small amounts of olive oil',
            'Avocados - limited',
            'Nuts and seeds - small portions',
            'Plant-based oils - limited',
            'Lean protein sources'
        ]
    }
};

// Activity level multipliers for calorie calculation
const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725
};

// Goal-based calorie adjustments
const goalAdjustments = {
    weightloss: -500,      // 500 calorie deficit
    maintenance: 0,         // No adjustment
    musclegain: 300         // 300 calorie surplus
};

// Macro nutrient percentages for different diets
const macroPercentages = {
    omnivore: {
        weightloss: { protein: 35, carbs: 45, fats: 20 },
        maintenance: { protein: 30, carbs: 50, fats: 20 },
        musclegain: { protein: 35, carbs: 50, fats: 15 }
    },
    vegetarian: {
        weightloss: { protein: 30, carbs: 50, fats: 20 },
        maintenance: { protein: 25, carbs: 55, fats: 20 },
        musclegain: { protein: 30, carbs: 55, fats: 15 }
    },
    vegan: {
        weightloss: { protein: 30, carbs: 50, fats: 20 },
        maintenance: { protein: 25, carbs: 55, fats: 20 },
        musclegain: { protein: 30, carbs: 55, fats: 15 }
    },
    keto: {
        weightloss: { protein: 30, carbs: 5, fats: 65 },
        maintenance: { protein: 25, carbs: 5, fats: 70 },
        musclegain: { protein: 35, carbs: 5, fats: 60 }
    },
    mediterranean: {
        weightloss: { protein: 25, carbs: 50, fats: 25 },
        maintenance: { protein: 23, carbs: 52, fats: 25 },
        musclegain: { protein: 30, carbs: 50, fats: 20 }
    },
    lowfat: {
        weightloss: { protein: 35, carbs: 50, fats: 15 },
        maintenance: { protein: 30, carbs: 55, fats: 15 },
        musclegain: { protein: 35, carbs: 55, fats: 10 }
    }
};

function updateDietPlan() {
    const dietaryPreference = document.getElementById('dietaryPreference').value;
    const activityLevel = document.querySelector('input[name="activityLevel"]:checked')?.value || 'moderate';
    const goal = document.querySelector('input[name="goal"]:checked')?.value || 'maintenance';
    
    const currentUser = getCurrentUser();
    if (!currentUser || !currentUser.bmi) return;
    
    // Calculate base calorie needs (simplified using BMI and activity)
    const bmi = parseFloat(currentUser.bmi);
    const baseCalories = bmi < 25 ? 2000 : bmi < 30 ? 2200 : 2400;
    const activityAdjustedCalories = baseCalories * activityMultipliers[activityLevel];
    const finalCalories = activityAdjustedCalories + goalAdjustments[goal];
    
    // Get macro percentages
    const macros = macroPercentages[dietaryPreference][goal];
    
    // Calculate macro grams (assuming 4 cal/g protein & carbs, 9 cal/g fat)
    const proteinGrams = (finalCalories * (macros.protein / 100)) / 4;
    const carbsGrams = (finalCalories * (macros.carbs / 100)) / 4;
    const fatsGrams = (finalCalories * (macros.fats / 100)) / 9;
    
    // Get diet plan
    const plan = dietPlans[dietaryPreference];
    
    // Update macro display
    const macroDiv = document.getElementById('macroNutrients');
    macroDiv.innerHTML = `
        <div style="text-align: center; margin-bottom: 15px;">
            <strong>Daily Calorie Target: ${Math.round(finalCalories)} kcal</strong>
        </div>
        <div class="macro-chart">
            <div class="macro-bar protein" style="flex: ${macros.protein}">
                Protein<br>${Math.round(proteinGrams)}g (${macros.protein}%)
            </div>
            <div class="macro-bar carbs" style="flex: ${macros.carbs}">
                Carbs<br>${Math.round(carbsGrams)}g (${macros.carbs}%)
            </div>
            <div class="macro-bar fats" style="flex: ${macros.fats}">
                Fats<br>${Math.round(fatsGrams)}g (${macros.fats}%)
            </div>
        </div>
    `;
    
    // Update diet plan display
    const dietDiv = document.getElementById('dietPlan');
    const dietTitle = document.getElementById('dietTitle');
    
    const preference = dietaryPreference.charAt(0).toUpperCase() + dietaryPreference.slice(1);
    const goalName = goal.charAt(0).toUpperCase() + goal.slice(1);
    dietTitle.textContent = `${preference} Diet Plan - ${goalName}`;
    
    let dietHTML = `
        <div style="text-align: center; margin-bottom: 15px;">
            <strong>Activity Level:</strong> ${activityLevel.charAt(0).toUpperCase() + activityLevel.slice(1)}<br>
            <strong>Goal:</strong> ${goalName}
        </div>
    `;
    
    // Proteins
    dietHTML += `
        <div class="food-list">
            <h4 style="color: #ff6b6b; margin-top: 0;">Protein Sources - ${Math.round(proteinGrams)}g per day</h4>
            <ul>
                ${plan.proteins.map(p => `<li>${p}</li>`).join('')}
            </ul>
            <em>Include 1-2 servings per meal for proper recovery and muscle building.</em>
        </div>
    `;
    
    // Carbs
    dietHTML += `
        <div class="food-list">
            <h4 style="color: #4ecdc4; margin-top: 0;">Carbohydrate Sources - ${Math.round(carbsGrams)}g per day</h4>
            <ul>
                ${plan.carbs.map(c => `<li>${c}</li>`).join('')}
            </ul>
            <em>Focus on complex carbs for sustained energy. Time majority around workouts.</em>
        </div>
    `;
    
    // Fats
    dietHTML += `
        <div class="food-list">
            <h4 style="color: #ffe66d; margin-top: 0;">Healthy Fats - ${Math.round(fatsGrams)}g per day</h4>
            <ul>
                ${plan.fats.map(f => `<li>${f}</li>`).join('')}
            </ul>
            <em>Prioritize unsaturated fats for heart health and hormone production.</em>
        </div>
    `;
    
    // Sample meal plan
    dietHTML += `
        <div class="food-list">
            <h4 style="color: #2ecc71; margin-top: 0;">Sample Daily Meal Structure</h4>
            <ul>
                <li>Breakfast: Lean protein and complex carbs with fruit</li>
                <li>Mid-Morning Snack: Nuts, seeds, or Greek yogurt</li>
                <li>Lunch: Lean protein and vegetables with whole grain</li>
                <li>Pre-Workout: Quick carbs and protein</li>
                <li>Dinner: Lean protein, vegetables and healthy fats</li>
                <li>Evening Snack: Optional casein protein or cottage cheese</li>
            </ul>
        </div>
    `;
    
    // Tips based on goal
    let tipHTML = `<div class="food-list"><h4 style="margin-top: 0;">Goal-Specific Tips</h4>`;
    
    if (goal === 'weightloss') {
        tipHTML += `
            <ul>
                <li>Create a 500-calorie deficit through diet and exercise</li>
                <li>Increase water intake to 3-4 liters daily</li>
                <li>Include fiber-rich foods for satiety</li>
                <li>Avoid liquid calories like sodas and soft drinks</li>
                <li>Focus on nutrient-dense foods</li>
                <li>Do cardio 3-5 times per week</li>
                <li>Track your meals consistently</li>
            </ul>
        `;
    } else if (goal === 'maintenance') {
        tipHTML += `
            <ul>
                <li>Maintain consistent calorie intake</li>
                <li>Balance all macronutrients appropriately</li>
                <li>Exercise 3-4 times per week</li>
                <li>Include variety in your diet</li>
                <li>Stay hydrated at 2-3 liters daily minimum</li>
                <li>Get adequate sleep of 7-9 hours</li>
                <li>Regular health check-ups</li>
            </ul>
        `;
    } else {
        tipHTML += `
            <ul>
                <li>Create a 300-calorie surplus daily</li>
                <li>Prioritize protein intake of 0.8-1g per lb of body weight</li>
                <li>Focus on strength training 3-5 days per week</li>
                <li>Increase calories gradually by 100-200 at a time</li>
                <li>Track progressive overload in workouts</li>
                <li>Get 7-9 hours of sleep for recovery</li>
                <li>Post-workout nutrition is crucial</li>
            </ul>
        `;
    }
    tipHTML += `</div>`;
    
    dietDiv.innerHTML = dietHTML + tipHTML;
}
