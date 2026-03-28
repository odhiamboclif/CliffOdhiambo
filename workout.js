// Workout plans for different fitness levels and goals
const workoutPlans = {
    beginner: {
        weightloss: {
            3: {
                name: 'Beginner Weight Loss - 3 Days',
                schedule: [
                    {
                        day: 'Monday - Full Body Cardio',
                        exercises: [
                            { name: 'Warm-up: 5 min brisk walking', reps: '', duration: '5 min', intensity: 'Light' },
                            { name: 'Treadmill or outdoor running', reps: '', duration: '20 min', intensity: 'Moderate' },
                            { name: 'Jumping jacks', reps: '3 sets x 15 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Burpees (modified)', reps: '3 sets x 10 reps', duration: '', intensity: 'Moderate' },
                            { name: 'High knees running', reps: '', duration: '2 min', intensity: 'Moderate' },
                            { name: 'Cool-down: walking and stretching', reps: '', duration: '5 min', intensity: 'Light' }
                        ]
                    },
                    {
                        day: 'Wednesday - Lower Body Strength',
                        exercises: [
                            { name: 'Warm-up: leg swings', reps: '10 each leg', duration: '', intensity: 'Light' },
                            { name: 'Bodyweight squats', reps: '3 sets x 15 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Walking lunges', reps: '3 sets x 12 reps per leg', duration: '', intensity: 'Moderate' },
                            { name: 'Step-ups on chair', reps: '3 sets x 10 reps per leg', duration: '', intensity: 'Moderate' },
                            { name: 'Calf raises', reps: '3 sets x 15 reps', duration: '', intensity: 'Light' },
                            { name: 'Wall sit', reps: '3 sets', duration: '20-30 sec', intensity: 'Moderate' }
                        ]
                    },
                    {
                        day: 'Friday - Upper Body Strength',
                        exercises: [
                            { name: 'Warm-up: arm circles', reps: '10 each direction', duration: '', intensity: 'Light' },
                            { name: 'Push-ups (modified on knees)', reps: '3 sets x 8-10 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Wall push-ups', reps: '3 sets x 15 reps', duration: '', intensity: 'Light' },
                            { name: 'Plank hold', reps: '3 sets', duration: '15-20 sec', intensity: 'Moderate' },
                            { name: 'Tricep dips on chair', reps: '3 sets x 10 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Shoulder press with water bottles', reps: '3 sets x 12 reps', duration: '', intensity: 'Light' }
                        ]
                    }
                ]
            },
            4: {
                name: 'Beginner Weight Loss - 4 Days',
                schedule: [
                    {
                        day: 'Monday - Cardio',
                        exercises: [
                            { name: 'Warm-up: 5 min walking', reps: '', duration: '5 min', intensity: 'Light' },
                            { name: 'Steady-state cardio (running, cycling, elliptical)', reps: '', duration: '30 min', intensity: 'Moderate' },
                            { name: 'Cool-down: stretching', reps: '', duration: '5 min', intensity: 'Light' }
                        ]
                    },
                    {
                        day: 'Tuesday - Full Body Strength',
                        exercises: [
                            { name: 'Warm-up: dynamic stretches', reps: '', duration: '5 min', intensity: 'Light' },
                            { name: 'Bodyweight squats', reps: '3 sets x 15 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Push-ups (modified)', reps: '3 sets x 10 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Walking lunges', reps: '3 sets x 12 reps per leg', duration: '', intensity: 'Moderate' },
                            { name: 'Plank hold', reps: '3 sets', duration: '20 sec', intensity: 'Moderate' },
                            { name: 'Tricep dips', reps: '3 sets x 10 reps', duration: '', intensity: 'Moderate' }
                        ]
                    },
                    {
                        day: 'Thursday - Cardio Intervals',
                        exercises: [
                            { name: 'Warm-up: 5 min light cardio', reps: '', duration: '5 min', intensity: 'Light' },
                            { name: 'Moderate intensity', reps: '', duration: '2 min', intensity: 'Moderate' },
                            { name: 'High intensity', reps: '', duration: '1 min', intensity: 'High' },
                            { name: 'Repeat 8-10 times', reps: '8-10 rounds', duration: '', intensity: 'Mixed' },
                            { name: 'Cool-down: walking', reps: '', duration: '5 min', intensity: 'Light' }
                        ]
                    },
                    {
                        day: 'Saturday - Active Recovery',
                        exercises: [
                            { name: 'Gentle yoga or tai chi', reps: '', duration: '20 min', intensity: 'Very Light' },
                            { name: 'Walking', reps: '', duration: '30 min', intensity: 'Light' },
                            { name: 'Stretching routine', reps: '', duration: '10 min', intensity: 'Light' }
                        ]
                    }
                ]
            }
        },
        musclegain: {
            4: {
                name: 'Beginner Muscle Gain - 4 Days',
                schedule: [
                    {
                        day: 'Monday - Chest and Triceps',
                        exercises: [
                            { name: 'Warm-up: arm circles and band pull-aparts', reps: '10 each', duration: '', intensity: 'Light' },
                            { name: 'Push-ups (incline or modified)', reps: '3 sets x 8-10 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Dumbbell bench press (light weights)', reps: '3 sets x 10 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Tricep dips on bench', reps: '3 sets x 8-10 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Overhead tricep extension', reps: '3 sets x 12 reps', duration: '', intensity: 'Light' }
                        ]
                    },
                    {
                        day: 'Tuesday - Back and Biceps',
                        exercises: [
                            { name: 'Warm-up: scapular pull-ups', reps: '5-10 reps', duration: '', intensity: 'Light' },
                            { name: 'Inverted rows (using table)', reps: '3 sets x 8-10 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Dumbbell rows', reps: '3 sets x 10 reps per arm', duration: '', intensity: 'Moderate' },
                            { name: 'Dumbbell curls', reps: '3 sets x 12 reps', duration: '', intensity: 'Light' },
                            { name: 'Hammer curls', reps: '3 sets x 10 reps', duration: '', intensity: 'Moderate' }
                        ]
                    },
                    {
                        day: 'Thursday - Legs',
                        exercises: [
                            { name: 'Warm-up: leg swings and bodyweight squats', reps: '', duration: '5 min', intensity: 'Light' },
                            { name: 'Goblet squats', reps: '3 sets x 12 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Bulgarian split squats', reps: '3 sets x 10 reps per leg', duration: '', intensity: 'Moderate' },
                            { name: 'Romanian deadlifts (light weights)', reps: '3 sets x 10 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Calf raises', reps: '3 sets x 15 reps', duration: '', intensity: 'Light' }
                        ]
                    },
                    {
                        day: 'Saturday - Full Body',
                        exercises: [
                            { name: 'Warm-up: 5 min cardio', reps: '', duration: '5 min', intensity: 'Light' },
                            { name: 'Push-ups', reps: '2 sets x 8 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Bodyweight squats', reps: '2 sets x 15 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Plank', reps: '2 sets', duration: '30 sec', intensity: 'Moderate' },
                            { name: 'Dumbbell rows', reps: '2 sets x 10 reps', duration: '', intensity: 'Moderate' }
                        ]
                    }
                ]
            }
        },
        endurance: {
            3: {
                name: 'Beginner Endurance - 3 Days',
                schedule: [
                    {
                        day: 'Monday - Steady-State Cardio',
                        exercises: [
                            { name: 'Warm-up: 5 min easy pace', reps: '', duration: '5 min', intensity: 'Light' },
                            { name: 'Moderate intensity cardio (running, cycling, swimming)', reps: '', duration: '25 min', intensity: 'Moderate' },
                            { name: 'Cool-down: easy pace', reps: '', duration: '5 min', intensity: 'Light' }
                        ]
                    },
                    {
                        day: 'Wednesday - Tempo Cardio',
                        exercises: [
                            { name: 'Warm-up: 5 min easy pace', reps: '', duration: '5 min', intensity: 'Light' },
                            { name: 'Build to harder pace', reps: '', duration: '15 min', intensity: 'Moderate-Hard' },
                            { name: 'Easy pace recovery', reps: '', duration: '5 min', intensity: 'Light' }
                        ]
                    },
                    {
                        day: 'Friday - Long, Easy Cardio',
                        exercises: [
                            { name: 'Warm-up: light activity', reps: '', duration: '5 min', intensity: 'Light' },
                            { name: 'Steady, conversational pace (can talk but not sing)', reps: '', duration: '30-35 min', intensity: 'Easy' },
                            { name: 'Cool-down and stretching', reps: '', duration: '5 min', intensity: 'Light' }
                        ]
                    }
                ]
            }
        },
        strength: {
            4: {
                name: 'Beginner Strength - 4 Days',
                schedule: [
                    {
                        day: 'Monday - Upper Body Strength',
                        exercises: [
                            { name: 'Warm-up: band pull-aparts', reps: '15 reps', duration: '', intensity: 'Light' },
                            { name: 'Push-ups (from knees if needed)', reps: '3 sets x 5-8 reps', duration: '', intensity: 'High' },
                            { name: 'Dumbbell bench press', reps: '3 sets x 6-8 reps', duration: '', intensity: 'High' },
                            { name: 'Barbell or dumbbell rows', reps: '3 sets x 6-8 reps', duration: '', intensity: 'High' }
                        ]
                    },
                    {
                        day: 'Tuesday - Lower Body Strength',
                        exercises: [
                            { name: 'Warm-up: leg swings', reps: '10 each leg', duration: '', intensity: 'Light' },
                            { name: 'Goblet or dumbbell squats', reps: '3 sets x 6-8 reps', duration: '', intensity: 'High' },
                            { name: 'Deadlifts (light weight, perfect form)', reps: '3 sets x 5 reps', duration: '', intensity: 'High' },
                            { name: 'Lunges', reps: '3 sets x 8 reps per leg', duration: '', intensity: 'High' }
                        ]
                    },
                    {
                        day: 'Thursday - Upper Body Strength',
                        exercises: [
                            { name: 'Warm-up: jumping jacks', reps: '15 reps', duration: '', intensity: 'Light' },
                            { name: 'Incline push-ups', reps: '3 sets x 8-10 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Dumbbell overhead press', reps: '3 sets x 6-8 reps', duration: '', intensity: 'High' },
                            { name: 'Bicep curls', reps: '3 sets x 8-10 reps', duration: '', intensity: 'Moderate' }
                        ]
                    },
                    {
                        day: 'Saturday - Lower Body Strength',
                        exercises: [
                            { name: 'Warm-up: bodyweight squats', reps: '10 reps', duration: '', intensity: 'Light' },
                            { name: 'Bulgarian split squats', reps: '3 sets x 6-8 reps per leg', duration: '', intensity: 'High' },
                            { name: 'Romanian deadlifts', reps: '3 sets x 8-10 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Calf raises', reps: '3 sets x 12 reps', duration: '', intensity: 'Light' }
                        ]
                    }
                ]
            }
        }
    },
    intermediate: {
        weightloss: {
            4: {
                name: 'Intermediate Weight Loss - 4 Days',
                schedule: [
                    {
                        day: 'Monday - HIIT Cardio',
                        exercises: [
                            { name: 'Warm-up: 5 min easy pace', reps: '', duration: '5 min', intensity: 'Light' },
                            { name: '30 sec high intensity - 30 sec recovery (15 rounds)', reps: '15 rounds', duration: '', intensity: 'High' },
                            { name: 'Cool-down and stretching', reps: '', duration: '5 min', intensity: 'Light' }
                        ]
                    },
                    {
                        day: 'Tuesday - Full Body Strength',
                        exercises: [
                            { name: 'Warm-up: dynamic stretches', reps: '', duration: '5 min', intensity: 'Light' },
                            { name: 'Barbell back squats', reps: '4 sets x 8 reps', duration: '', intensity: 'High' },
                            { name: 'Dumbbell bench press', reps: '3 sets x 10 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Barbell deadlifts', reps: '4 sets x 6 reps', duration: '', intensity: 'High' },
                            { name: 'Planks with leg raise', reps: '3 sets x 10 reps', duration: '', intensity: 'Moderate' }
                        ]
                    },
                    {
                        day: 'Thursday - Steady Cardio + Strength',
                        exercises: [
                            { name: 'Warm-up: 5 min light cardio', reps: '', duration: '5 min', intensity: 'Light' },
                            { name: 'Moderate cardio', reps: '', duration: '20 min', intensity: 'Moderate' },
                            { name: 'Circuit: jumping jacks, burpees, mountain climbers', reps: '3 rounds', duration: '30 sec each', intensity: 'High' },
                            { name: 'Cool-down: walking and stretching', reps: '', duration: '5 min', intensity: 'Light' }
                        ]
                    },
                    {
                        day: 'Saturday - Active Recovery',
                        exercises: [
                            { name: 'Yoga or Pilates', reps: '', duration: '30 min', intensity: 'Easy' },
                            { name: 'Walking on incline (treadmill)', reps: '', duration: '20 min', intensity: 'Easy-Moderate' },
                            { name: 'Full body stretching', reps: '', duration: '10 min', intensity: 'Light' }
                        ]
                    }
                ]
            }
        },
        musclegain: {
            5: {
                name: 'Intermediate Muscle Gain - 5 Days',
                schedule: [
                    {
                        day: 'Monday - Chest and Triceps',
                        exercises: [
                            { name: 'Barbell bench press', reps: '4 sets x 6-8 reps', duration: '', intensity: 'High' },
                            { name: 'Incline dumbbell press', reps: '3 sets x 8-10 reps', duration: '', intensity: 'Moderate-High' },
                            { name: 'Dips (assisted if needed)', reps: '3 sets x 6-10 reps', duration: '', intensity: 'High' },
                            { name: 'Tricep rope pushdowns', reps: '3 sets x 10-12 reps', duration: '', intensity: 'Moderate' }
                        ]
                    },
                    {
                        day: 'Tuesday - Back and Biceps',
                        exercises: [
                            { name: 'Deadlifts', reps: '4 sets x 5-6 reps', duration: '', intensity: 'High' },
                            { name: 'Barbell rows', reps: '4 sets x 8-10 reps', duration: '', intensity: 'High' },
                            { name: 'Barbell curls', reps: '3 sets x 8-10 reps', duration: '', intensity: 'Moderate-High' },
                            { name: 'Face pulls', reps: '3 sets x 12-15 reps', duration: '', intensity: 'Light-Moderate' }
                        ]
                    },
                    {
                        day: 'Wednesday - Active Recovery',
                        exercises: [
                            { name: 'Light cardio (walking, easy cycling)', reps: '', duration: '20 min', intensity: 'Light' },
                            { name: 'Mobility and stretching', reps: '', duration: '20 min', intensity: 'Light' }
                        ]
                    },
                    {
                        day: 'Thursday - Legs',
                        exercises: [
                            { name: 'Barbell back squats', reps: '4 sets x 6-8 reps', duration: '', intensity: 'High' },
                            { name: 'Romanian deadlifts', reps: '3 sets x 8-10 reps', duration: '', intensity: 'Moderate-High' },
                            { name: 'Leg press', reps: '3 sets x 8-10 reps', duration: '', intensity: 'Moderate-High' },
                            { name: 'Leg curls', reps: '3 sets x 10-12 reps', duration: '', intensity: 'Moderate' }
                        ]
                    },
                    {
                        day: 'Friday - Shoulders and Arms',
                        exercises: [
                            { name: 'Military press (standing)', reps: '4 sets x 6-8 reps', duration: '', intensity: 'High' },
                            { name: 'Lateral raises', reps: '3 sets x 10-12 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Dumbbell curls', reps: '3 sets x 8-10 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Tricep overhead extension', reps: '3 sets x 10-12 reps', duration: '', intensity: 'Moderate' }
                        ]
                    }
                ]
            }
        }
    },
    advanced: {
        strength: {
            5: {
                name: 'Advanced Strength - 5 Days',
                schedule: [
                    {
                        day: 'Monday - Max Effort Upper Body',
                        exercises: [
                            { name: 'Heavy barbell bench press', reps: '1-3 sets x 1-5 reps', duration: '', intensity: 'Very High' },
                            { name: 'Board press or floor press', reps: '3-4 sets x 3-5 reps', duration: '', intensity: 'Very High' },
                            { name: 'Chest-supported rows', reps: '4 sets x 6-8 reps', duration: '', intensity: 'High' }
                        ]
                    },
                    {
                        day: 'Tuesday - Repetition Lower Body',
                        exercises: [
                            { name: 'Leg press', reps: '4 sets x 8-10 reps', duration: '', intensity: 'High' },
                            { name: 'Leg curls', reps: '3 sets x 8-10 reps', duration: '', intensity: 'Moderate-High' },
                            { name: 'Leg extensions', reps: '3 sets x 10-12 reps', duration: '', intensity: 'Moderate' }
                        ]
                    },
                    {
                        day: 'Wednesday - Max Effort Lower Body',
                        exercises: [
                            { name: 'Heavy deadlifts', reps: '1-3 sets x 1-5 reps', duration: '', intensity: 'Very High' },
                            { name: 'Box squats', reps: '3-4 sets x 3-5 reps', duration: '', intensity: 'Very High' },
                            { name: 'Belt squats or hack squats', reps: '3 sets x 6-8 reps', duration: '', intensity: 'High' }
                        ]
                    },
                    {
                        day: 'Thursday - Repetition Upper Body',
                        exercises: [
                            { name: 'Dumbbell bench press', reps: '3 sets x 8-12 reps', duration: '', intensity: 'Moderate-High' },
                            { name: 'Barbell rows', reps: '4 sets x 6-10 reps', duration: '', intensity: 'High' },
                            { name: 'Pull-ups or lat pulldowns', reps: '3 sets x 8-12 reps', duration: '', intensity: 'Moderate-High' }
                        ]
                    },
                    {
                        day: 'Friday - Accessory Work',
                        exercises: [
                            { name: 'Lateral raises', reps: '3 sets x 12-15 reps', duration: '', intensity: 'Moderate' },
                            { name: 'Barbell curls', reps: '3 sets x 6-10 reps', duration: '', intensity: 'Moderate-High' },
                            { name: 'Tricep work (rope, bar, dumbbell)', reps: '3 sets x 8-12 reps', duration: '', intensity: 'Moderate' }
                        ]
                    }
                ]
            }
        }
    }
};

function updateWorkoutPlan() {
    const fitnessLevel = document.querySelector('input[name="fitnessLevel"]:checked')?.value || 'beginner';
    const fitnessGoal = document.querySelector('input[name="fitnessGoal"]:checked')?.value || 'weightloss';
    const daysPerWeek = document.getElementById('daysPerWeek').value;
    
    const workoutTitle = document.getElementById('workoutTitle');
    const workoutDiv = document.getElementById('workoutPlan');
    
    // Try to get the plan from available options
    let plan = null;
    
    if (workoutPlans[fitnessLevel] && workoutPlans[fitnessLevel][fitnessGoal]) {
        const plans = workoutPlans[fitnessLevel][fitnessGoal];
        plan = plans[daysPerWeek] || Object.values(plans)[0];
    } else {
        workoutDiv.innerHTML = '<p>Workout plan for this combination is not yet available. Please select different options or contact support.</p>';
        return;
    }
    
    if (!plan) {
        workoutDiv.innerHTML = '<p>Workout plan not available. Please select different options.</p>';
        return;
    }
    
    const level = fitnessLevel.charAt(0).toUpperCase() + fitnessLevel.slice(1);
    const goal = fitnessGoal.charAt(0).toUpperCase() + fitnessGoal.slice(1);
    
    workoutTitle.textContent = `${level} - ${goal} (${daysPerWeek} Days/Week)`;
    
    let workoutHTML = '';
    
    plan.schedule.forEach((dayPlan, index) => {
        workoutHTML += `
            <div class="workout-card">
                <h4 style="color: green; margin-top: 0;">${dayPlan.day}</h4>
                ${dayPlan.exercises.map(exercise => {
                    let exerciseDetails = `<strong>${exercise.name}</strong>`;
                    if (exercise.reps) exerciseDetails += ` - ${exercise.reps}`;
                    if (exercise.duration) exerciseDetails += ` - ${exercise.duration}`;
                    if (exercise.intensity) exerciseDetails += ` [${exercise.intensity}]`;
                    
                    return `<div class="exercise-item">${exerciseDetails}</div>`;
                }).join('')}
            </div>
        `;
    });
    
    // Add weekly guidelines
    workoutHTML += `
        <div class="tips-box">
            <strong>Weekly Guidelines for ${goal}:</strong><br>
    `;
    
    if (fitnessGoal === 'weightloss') {
        workoutHTML += `
            - Focus on high-intensity cardio and full-body workouts<br>
            - Maintain a calorie deficit through diet and exercise<br>
            - Rest: 1-2 rest days per week<br>
            - Recovery: 48 hours between heavy lifting for same muscle groups
        `;
    } else if (fitnessGoal === 'musclegain') {
        workoutHTML += `
            - Progressive overload: increase weight or reps each week<br>
            - Protein intake: 0.7-1g per lb of body weight<br>
            - Rest: At least 1 full rest day per week<br>
            - Focus on form over weight at all times
        `;
    } else if (fitnessGoal === 'endurance') {
        workoutHTML += `
            - Build aerobic base gradually<br>
            - Include one long, easy session per week<br>
            - Include tempo and high-intensity sessions<br>
            - Cross-training recommended (running, cycling, swimming)
        `;
    } else if (fitnessGoal === 'strength') {
        workoutHTML += `
            - Progressive overload with heavier weights<br>
            - Lower rep ranges (3-8 reps per set)<br>
            - Longer rest between sets (2-3 minutes)<br>
            - Complete rest days between heavy sessions
        `;
    }
    
    workoutHTML += `</div>`;
    
    workoutDiv.innerHTML = workoutHTML;
}
