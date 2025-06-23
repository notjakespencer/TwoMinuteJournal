export type PromptCategory = 
  | 'gratitude'
  | 'reflection'
  | 'growth'
  | 'relationships'
  | 'creativity'
  | 'mindfulness'
  | 'goals'
  | 'challenges';

export interface JournalPrompt {
  text: string;
  category: PromptCategory;
}

export const prompts: JournalPrompt[] = [
  // Gratitude Category (45 prompts)
  {
    text: "What's one thing that made you smile today?",
    category: 'gratitude'
  },
  {
    text: "What's a small detail you're grateful for that others might overlook?",
    category: 'gratitude'
  },
  {
    text: "What's a challenge you faced that you're now grateful for?",
    category: 'gratitude'
  },
  {
    text: "What's something someone did for you today that you appreciate?",
    category: 'gratitude'
  },
  {
    text: "What's a simple pleasure you experienced today?",
    category: 'gratitude'
  },
  {
    text: "What's a possession you're grateful to have?",
    category: 'gratitude'
  },
  {
    text: "What's a skill or talent you're grateful to possess?",
    category: 'gratitude'
  },
  {
    text: "What's a place you're grateful to have visited?",
    category: 'gratitude'
  },
  {
    text: "What's a book or movie you're grateful to have experienced?",
    category: 'gratitude'
  },
  {
    text: "What's a lesson you're grateful to have learned?",
    category: 'gratitude'
  },
  {
    text: "What's a technology you're grateful exists?",
    category: 'gratitude'
  },
  {
    text: "What's a food you're grateful to have tried?",
    category: 'gratitude'
  },
  {
    text: "What's a moment of peace you're grateful for?",
    category: 'gratitude'
  },
  {
    text: "What's a piece of advice you're grateful to have received?",
    category: 'gratitude'
  },
  {
    text: "What's a tradition you're grateful to be part of?",
    category: 'gratitude'
  },
  {
    text: "What's a memory you're grateful to have?",
    category: 'gratitude'
  },
  {
    text: "What's a quality in yourself you're grateful for?",
    category: 'gratitude'
  },
  {
    text: "What's a quality in others you're grateful for?",
    category: 'gratitude'
  },
  {
    text: "What's a change you're grateful happened?",
    category: 'gratitude'
  },
  {
    text: "What's a convenience you're grateful for?",
    category: 'gratitude'
  },
  {
    text: "What's a challenge you're grateful you overcame?",
    category: 'gratitude'
  },
  {
    text: "What's a person you're grateful to have met?",
    category: 'gratitude'
  },
  {
    text: "What's a moment of joy you're grateful for?",
    category: 'gratitude'
  },
  {
    text: "What's a comfort you're grateful to have?",
    category: 'gratitude'
  },
  {
    text: "What's a discovery you're grateful to have made?",
    category: 'gratitude'
  },
  {
    text: "What's a connection you're grateful to have formed?",
    category: 'gratitude'
  },
  {
    text: "What's a resource you're grateful to have access to?",
    category: 'gratitude'
  },
  {
    text: "What's a freedom you're grateful to have?",
    category: 'gratitude'
  },
  {
    text: "What's a beauty you're grateful to have witnessed?",
    category: 'gratitude'
  },
  {
    text: "What's a kindness you're grateful to have received?",
    category: 'gratitude'
  },
  {
    text: "What's a kindness you're grateful to have given?",
    category: 'gratitude'
  },
  {
    text: "What's a lesson you're grateful to have learned the hard way?",
    category: 'gratitude'
  },
  {
    text: "What's a moment of clarity you're grateful for?",
    category: 'gratitude'
  },
  {
    text: "What's a support system you're grateful to have?",
    category: 'gratitude'
  },
  {
    text: "What's a small victory you're grateful for?",
    category: 'gratitude'
  },
  {
    text: "What's a piece of art you're grateful exists?",
    category: 'gratitude'
  },
  {
    text: "What's a piece of music you're grateful to have heard?",
    category: 'gratitude'
  },
  {
    text: "What's a piece of wisdom you're grateful to have received?",
    category: 'gratitude'
  },
  {
    text: "What's a piece of technology you're grateful to have mastered?",
    category: 'gratitude'
  },
  {
    text: "What's a piece of nature you're grateful to have experienced?",
    category: 'gratitude'
  },
  {
    text: "What's a piece of history you're grateful to have learned?",
    category: 'gratitude'
  },
  {
    text: "What's a piece of culture you're grateful to have experienced?",
    category: 'gratitude'
  },
  {
    text: "What's a piece of knowledge you're grateful to have gained?",
    category: 'gratitude'
  },
  {
    text: "What's a piece of advice you're grateful to have ignored?",
    category: 'gratitude'
  },
  {
    text: "What's a piece of your past you're grateful to have moved on from?",
    category: 'gratitude'
  },
  // Reflection Category (45 prompts)
  {
    text: "What's a moment today that you want to remember?",
    category: 'reflection'
  },
  {
    text: "What's something you learned about yourself today?",
    category: 'reflection'
  },
  {
    text: "What's a decision you made today that you're proud of?",
    category: 'reflection'
  },
  {
    text: "What's a thought or idea that's been on your mind lately?",
    category: 'reflection'
  },
  {
    text: "What's a moment today that made you feel strong?",
    category: 'reflection'
  },
  {
    text: "What's a pattern you've noticed in your behavior?",
    category: 'reflection'
  },
  {
    text: "What's a belief you've changed your mind about?",
    category: 'reflection'
  },
  {
    text: "What's a moment that changed your perspective?",
    category: 'reflection'
  },
  {
    text: "What's a question you've been pondering?",
    category: 'reflection'
  },
  {
    text: "What's a realization you had recently?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel understood?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel misunderstood?",
    category: 'reflection'
  },
  {
    text: "What's a conversation that stuck with you?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel proud?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel vulnerable?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel confident?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel uncertain?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel inspired?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel challenged?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel peaceful?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel excited?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel nostalgic?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel hopeful?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel disappointed?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel grateful?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel curious?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel surprised?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel accomplished?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel overwhelmed?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel at peace?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel conflicted?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel connected?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel disconnected?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel understood?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel misunderstood?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel powerful?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel powerless?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel creative?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel analytical?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel intuitive?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel logical?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel emotional?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel rational?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel spiritual?",
    category: 'reflection'
  },
  {
    text: "What's a moment that made you feel grounded?",
    category: 'reflection'
  },
  // Growth Category (45 prompts)
  {
    text: "What's one thing you'd like to improve tomorrow?",
    category: 'growth'
  },
  {
    text: "What's a skill you're currently developing?",
    category: 'growth'
  },
  {
    text: "What's a lesson you learned recently that you want to remember?",
    category: 'growth'
  },
  {
    text: "What's a goal you're working towards?",
    category: 'growth'
  },
  {
    text: "What's something you're doing differently now compared to last year?",
    category: 'growth'
  },
  {
    text: "What's a habit you're trying to build?",
    category: 'growth'
  },
  {
    text: "What's a habit you're trying to break?",
    category: 'growth'
  },
  {
    text: "What's a new perspective you've gained recently?",
    category: 'growth'
  },
  {
    text: "What's a skill you've improved in the last month?",
    category: 'growth'
  },
  {
    text: "What's a challenge that's helping you grow?",
    category: 'growth'
  },
  {
    text: "What's a book that changed your perspective?",
    category: 'growth'
  },
  {
    text: "What's a conversation that helped you grow?",
    category: 'growth'
  },
  {
    text: "What's a mistake you learned from recently?",
    category: 'growth'
  },
  {
    text: "What's a fear you're working to overcome?",
    category: 'growth'
  },
  {
    text: "What's a boundary you're learning to set?",
    category: 'growth'
  },
  {
    text: "What's a new hobby you're exploring?",
    category: 'growth'
  },
  {
    text: "What's a skill you want to master?",
    category: 'growth'
  },
  {
    text: "What's a personal project you're working on?",
    category: 'growth'
  },
  {
    text: "What's a new routine you're trying to establish?",
    category: 'growth'
  },
  {
    text: "What's a new way of thinking you're adopting?",
    category: 'growth'
  },
  {
    text: "What's a new way of communicating you're learning?",
    category: 'growth'
  },
  {
    text: "What's a new way of problem-solving you're developing?",
    category: 'growth'
  },
  {
    text: "What's a new way of managing your time?",
    category: 'growth'
  },
  {
    text: "What's a new way of taking care of yourself?",
    category: 'growth'
  },
  {
    text: "What's a new way of handling stress?",
    category: 'growth'
  },
  {
    text: "What's a new way of showing up for others?",
    category: 'growth'
  },
  {
    text: "What's a new way of showing up for yourself?",
    category: 'growth'
  },
  {
    text: "What's a new way of thinking about success?",
    category: 'growth'
  },
  {
    text: "What's a new way of thinking about failure?",
    category: 'growth'
  },
  {
    text: "What's a new way of thinking about relationships?",
    category: 'growth'
  },
  {
    text: "What's a new way of thinking about work?",
    category: 'growth'
  },
  {
    text: "What's a new way of thinking about health?",
    category: 'growth'
  },
  {
    text: "What's a new way of thinking about money?",
    category: 'growth'
  },
  {
    text: "What's a new way of thinking about time?",
    category: 'growth'
  },
  {
    text: "What's a new way of thinking about learning?",
    category: 'growth'
  },
  {
    text: "What's a new way of thinking about creativity?",
    category: 'growth'
  },
  {
    text: "What's a new way of thinking about leadership?",
    category: 'growth'
  },
  {
    text: "What's a new way of thinking about community?",
    category: 'growth'
  },
  {
    text: "What's a new way of thinking about purpose?",
    category: 'growth'
  },
  {
    text: "What's a new way of thinking about happiness?",
    category: 'growth'
  },
  {
    text: "What's a new way of thinking about success?",
    category: 'growth'
  },
  {
    text: "What's a new way of thinking about failure?",
    category: 'growth'
  },
  {
    text: "What's a new way of thinking about change?",
    category: 'growth'
  },
  {
    text: "What's a new way of thinking about growth?",
    category: 'growth'
  },
  // Relationships Category (45 prompts)
  {
    text: "What's a kind gesture you witnessed or performed today?",
    category: 'relationships'
  },
  {
    text: "What's a conversation you had today that was meaningful?",
    category: 'relationships'
  },
  {
    text: "What's something someone said that stuck with you?",
    category: 'relationships'
  },
  {
    text: "What's a way you connected with someone today?",
    category: 'relationships'
  },
  {
    text: "What's a relationship you're grateful for and why?",
    category: 'relationships'
  },
  {
    text: "What's a way you showed up for someone today?",
    category: 'relationships'
  },
  {
    text: "What's a way someone showed up for you today?",
    category: 'relationships'
  },
  {
    text: "What's a boundary you set in a relationship recently?",
    category: 'relationships'
  },
  {
    text: "What's a boundary someone set with you recently?",
    category: 'relationships'
  },
  {
    text: "What's a relationship you're working to improve?",
    category: 'relationships'
  },
  {
    text: "What's a relationship you're learning to let go of?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you something?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's challenging you?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's supporting you?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's inspiring you?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's healing you?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's growing you?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's changing you?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's surprising you?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's comforting you?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's pushing you?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's pulling you?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's grounding you?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's lifting you?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you patience?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you forgiveness?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you love?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you trust?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you respect?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you communication?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you compromise?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you boundaries?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you vulnerability?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you strength?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you weakness?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you growth?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you change?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you acceptance?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you rejection?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you connection?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you disconnection?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you presence?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you absence?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you giving?",
    category: 'relationships'
  },
  {
    text: "What's a relationship that's teaching you receiving?",
    category: 'relationships'
  },
  // Creativity Category (45 prompts)
  {
    text: "What's a creative idea you had today?",
    category: 'creativity'
  },
  {
    text: "What's something you'd like to create?",
    category: 'creativity'
  },
  {
    text: "What's a creative solution you found to a problem?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you expressed yourself today?",
    category: 'creativity'
  },
  {
    text: "What's a creative project you're working on?",
    category: 'creativity'
  },
  {
    text: "What's a creative outlet you enjoy?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could solve a current challenge?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could help someone?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could improve your day?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could learn something new?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could share your knowledge?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could make someone smile?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could show appreciation?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could celebrate a small win?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could practice self-care?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could organize your space?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could start your day?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could end your day?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could connect with nature?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could connect with others?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could connect with yourself?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could make a difference?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could inspire others?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could be inspired?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express gratitude?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express love?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express joy?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express sadness?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express anger?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express fear?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express hope?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express dreams?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express goals?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express values?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express beliefs?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express thoughts?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express feelings?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express experiences?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express memories?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express lessons?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express wisdom?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express knowledge?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express skills?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express talents?",
    category: 'creativity'
  },
  {
    text: "What's a creative way you could express passions?",
    category: 'creativity'
  },
  // Mindfulness Category (45 prompts)
  {
    text: "What's a moment of peace you experienced today?",
    category: 'mindfulness'
  },
  {
    text: "What's a sensation you noticed in your body?",
    category: 'mindfulness'
  },
  {
    text: "What's a sound you heard that caught your attention?",
    category: 'mindfulness'
  },
  {
    text: "What's a smell you noticed today?",
    category: 'mindfulness'
  },
  {
    text: "What's a taste you savored today?",
    category: 'mindfulness'
  },
  {
    text: "What's a sight that made you pause?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you were fully present?",
    category: 'mindfulness'
  },
  {
    text: "What's a thought you observed without judgment?",
    category: 'mindfulness'
  },
  {
    text: "What's an emotion you noticed arising?",
    category: 'mindfulness'
  },
  {
    text: "What's a breath you took consciously?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt grounded?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt centered?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt balanced?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt calm?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt at peace?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt connected?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt aware?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt mindful?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt present?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt focused?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt clear?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt still?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt quiet?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt serene?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt tranquil?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt harmonious?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt aligned?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt in flow?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt in sync?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt in tune?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt in balance?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt in harmony?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt in peace?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt in stillness?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt in silence?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt in awareness?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt in presence?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt in mindfulness?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt in clarity?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt in focus?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt in calm?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt in tranquility?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt in serenity?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt in balance?",
    category: 'mindfulness'
  },
  {
    text: "What's a moment you felt in connection?",
    category: 'mindfulness'
  },
  // Goals Category (45 prompts)
  {
    text: "What's a goal you're working towards?",
    category: 'goals'
  },
  {
    text: "What's a small step you took towards your goal today?",
    category: 'goals'
  },
  {
    text: "What's a goal you achieved recently?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for tomorrow?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for this week?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for this month?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for this year?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your career?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your health?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your relationships?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your personal growth?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your learning?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your creativity?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your mindfulness?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your finances?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your home?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your community?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your impact?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your legacy?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your happiness?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your peace?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your balance?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your energy?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your time?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your focus?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your productivity?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your organization?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your habits?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your routines?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your skills?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your talents?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your strengths?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your weaknesses?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your challenges?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your growth?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your learning?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your development?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your progress?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your success?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your achievement?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your fulfillment?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your purpose?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your meaning?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your values?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your vision?",
    category: 'goals'
  },
  {
    text: "What's a goal you're setting for your dreams?",
    category: 'goals'
  },
  // Challenges Category (45 prompts)
  {
    text: "What's a challenge you're facing right now?",
    category: 'challenges'
  },
  {
    text: "What's a challenge you overcame recently?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's teaching you something?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's making you stronger?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your patience?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your resilience?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your courage?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your faith?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your trust?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your boundaries?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your limits?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your skills?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your knowledge?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your wisdom?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your character?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your values?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your beliefs?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your relationships?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your communication?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your understanding?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your perspective?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your mindset?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your attitude?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your approach?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your strategy?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your plan?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your preparation?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your readiness?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your adaptability?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your flexibility?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your creativity?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your innovation?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your problem-solving?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your decision-making?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your leadership?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your teamwork?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your collaboration?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your cooperation?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your compromise?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your negotiation?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your conflict resolution?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your emotional intelligence?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your self-awareness?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your self-regulation?",
    category: 'challenges'
  },
  {
    text: "What's a challenge that's testing your motivation?",
    category: 'challenges'
  }
];

// Get a random prompt from a specific category
export const getRandomPromptByCategory = (category: PromptCategory): JournalPrompt => {
  const categoryPrompts = prompts.filter(p => p.category === category);
  const randomIndex = Math.floor(Math.random() * categoryPrompts.length);
  return categoryPrompts[randomIndex];
};

// Get a random prompt from any category
export const getRandomPrompt = (): JournalPrompt => {
  const randomIndex = Math.floor(Math.random() * prompts.length);
  return prompts[randomIndex];
};

// Get today's prompt based on the date
export const getTodaysPrompt = (customIndex?: number): JournalPrompt => {
  if (customIndex !== undefined) {
    return prompts[customIndex % prompts.length];
  }
  
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
  return prompts[dayOfYear % prompts.length];
};

// Async function to get today's prompt with custom index from storage
export const getTodaysPromptAsync = async (): Promise<JournalPrompt> => {
  // Import here to avoid circular dependency
  const { getTodaysPromptIndex } = await import('./storage');
  const customIndex = await getTodaysPromptIndex();
  
  if (customIndex !== null) {
    return getTodaysPrompt(customIndex);
  }
  
  return getTodaysPrompt();
}; 