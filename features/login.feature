Feature: Sisselogimise funktsionaalsus

  Scenario: Kasutaja saab edukalt sisse logida
    Given Kasutaja avab sisselogimise lehe
    When Kasutaja sisestab kehtivad kasutajatunnused
    And Vajutab "Logi sisse" nuppu
    Then Kasutaja peaks olema sisselogitud ja nägema avalehte

  Scenario: Forgot password link avab parooli taastamise lehe
    Given Kasutaja avab sisselogimise lehe
    When Kasutaja klikib linki "Forgot password?"
    Then Kasutaja näeb parooli taastamise lehte
